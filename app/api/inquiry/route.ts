import { NextResponse } from "next/server";

export const runtime = "nodejs";

type InquiryPayload = {
  name?: unknown;
  contact?: unknown;
  message?: unknown;
  consent?: unknown;
  website?: unknown;
  startedAt?: unknown;
  page?: unknown;
};

type Inquiry = {
  name: string;
  contact: string;
  message: string;
  page: string;
  createdAt: string;
  ip: string;
  userAgent: string;
};

const rateLimit = new Map<string, number[]>();
const RATE_LIMIT_WINDOW = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const MIN_FORM_TIME = 2500;

function clean(value: unknown, maxLength = 1000) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function getIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");

  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }

  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const attempts = rateLimit
    .get(ip)
    ?.filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW);
  const recentAttempts = attempts || [];

  if (recentAttempts.length >= RATE_LIMIT_MAX) {
    rateLimit.set(ip, recentAttempts);
    return true;
  }

  rateLimit.set(ip, [...recentAttempts, now]);
  return false;
}

function getMissingRequiredConfig() {
  return [
    "TELEGRAM_BOT_TOKEN",
    "TELEGRAM_CHAT_ID",
    "GOOGLE_SHEETS_WEBHOOK_URL",
    "GOOGLE_SHEETS_WEBHOOK_SECRET",
  ].filter((key) => !process.env[key]);
}

function getMissingEmailConfig() {
  return ["RESEND_API_KEY", "RESEND_FROM_EMAIL", "INQUIRY_EMAIL"].filter(
    (key) => !process.env[key]
  );
}

function makeTelegramMessage(inquiry: Inquiry) {
  return [
    "Новая заявка с сайта",
    "",
    `Имя: ${inquiry.name}`,
    `Контакт: ${inquiry.contact}`,
    inquiry.message ? `Что снимаем: ${inquiry.message}` : "Что снимаем: не указано",
    `Страница: ${inquiry.page}`,
    `Время: ${inquiry.createdAt}`,
  ].join("\n");
}

function makeEmailHtml(inquiry: Inquiry) {
  const rows = [
    ["Имя", inquiry.name],
    ["Контакт", inquiry.contact],
    ["Что снимаем", inquiry.message || "Не указано"],
    ["Страница", inquiry.page],
    ["Время", inquiry.createdAt],
    ["IP", inquiry.ip],
    ["User Agent", inquiry.userAgent],
  ];

  const body = rows
    .map(
      ([label, value]) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #e4ded4;color:#77715f;width:160px;">${escapeHtml(
            label
          )}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #e4ded4;color:#2f2e2b;">${escapeHtml(
            value
          )}</td>
        </tr>`
    )
    .join("");

  return `
    <div style="font-family:Arial,sans-serif;background:#f6f3ee;padding:28px;color:#2f2e2b;">
      <div style="max-width:680px;margin:0 auto;background:#fff;padding:28px;border-radius:18px;">
        <h1 style="font-family:Georgia,serif;font-size:30px;font-weight:400;margin:0 0 20px;">Новая заявка</h1>
        <table style="width:100%;border-collapse:collapse;font-size:15px;">${body}</table>
      </div>
    </div>`;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function sendTelegram(inquiry: Inquiry) {
  const response = await fetch(
    `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: process.env.TELEGRAM_CHAT_ID,
        text: makeTelegramMessage(inquiry),
      }),
    }
  );

  if (!response.ok) {
    const responseText = await response.text().catch(() => "");
    throw new Error(
      `Telegram failed with ${response.status}: ${responseText || "empty response"}`
    );
  }
}

async function saveToSheets(inquiry: Inquiry) {
  const response = await fetch(process.env.GOOGLE_SHEETS_WEBHOOK_URL || "", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      secret: process.env.GOOGLE_SHEETS_WEBHOOK_SECRET,
      ...inquiry,
    }),
  });

  if (!response.ok) {
    const responseText = await response.text().catch(() => "");
    throw new Error(
      `Google Sheets failed with ${response.status}: ${responseText || "empty response"}`
    );
  }
}

async function sendEmail(inquiry: Inquiry) {
  const missingEmailConfig = getMissingEmailConfig();

  if (missingEmailConfig.length) {
    console.error(
      "Resend skipped: missing email config",
      missingEmailConfig.join(", ")
    );
    return;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM_EMAIL,
      to: process.env.INQUIRY_EMAIL,
      subject: `Новая заявка: ${inquiry.name}`,
      html: makeEmailHtml(inquiry),
      text: makeTelegramMessage(inquiry),
      reply_to: inquiry.contact.includes("@") ? inquiry.contact : undefined,
    }),
  });

  if (!response.ok) {
    const responseText = await response.text().catch(() => "");
    throw new Error(
      `Resend failed with ${response.status}: ${responseText || "empty response"}`
    );
  }
}

export async function POST(request: Request) {
  let payload: InquiryPayload;

  try {
    payload = (await request.json()) as InquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Не удалось прочитать заявку." },
      { status: 400 }
    );
  }

  const ip = getIp(request);
  const name = clean(payload.name, 120);
  const contact = clean(payload.contact, 200);
  const message = clean(payload.message, 2000);
  const page = clean(payload.page, 500);
  const website = clean(payload.website, 200);
  const startedAt =
    typeof payload.startedAt === "number" ? payload.startedAt : Number(payload.startedAt);
  const formAge = Date.now() - startedAt;

  if (website || formAge < MIN_FORM_TIME || isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, message: "Заявка не отправлена. Попробуйте еще раз чуть позже." },
      { status: 429 }
    );
  }

  if (!payload.consent || !name || !contact) {
    return NextResponse.json(
      { ok: false, message: "Заполните имя, контакт и согласие на обработку данных." },
      { status: 400 }
    );
  }

  const missingConfig = getMissingRequiredConfig();

  if (missingConfig.length) {
    return NextResponse.json(
      {
        ok: false,
        message: `Форма пока не подключена: не заполнены ${missingConfig.join(", ")}.`,
      },
      { status: 503 }
    );
  }

  const inquiry: Inquiry = {
    name,
    contact,
    message,
    page,
    createdAt: new Date().toLocaleString("ru-RU", {
      timeZone: "Europe/Moscow",
    }),
    ip,
    userAgent: request.headers.get("user-agent") || "",
  };

  try {
    await sendTelegram(inquiry);
    await saveToSheets(inquiry);
  } catch (error) {
    console.error("Required inquiry delivery failed", error);
    return NextResponse.json(
      {
        ok: false,
        message:
          "Заявка не отправилась из-за ошибки подключения. Попробуйте еще раз или напишите мне в Telegram.",
      },
      { status: 502 }
    );
  }

  try {
    await sendEmail(inquiry);
  } catch (error) {
    console.error("Optional Resend delivery failed", error);
  }

  return NextResponse.json({
    ok: true,
    message: "Спасибо, заявка отправлена. Я свяжусь с вами в ближайшее время.",
  });
}
