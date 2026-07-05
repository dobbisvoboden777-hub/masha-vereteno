"use client";

import { FormEvent, useState } from "react";

type SubmitState = "idle" | "sending" | "success" | "error";

export default function ContactForm({
  initialMessage = "",
}: {
  initialMessage?: string;
}) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState(initialMessage);
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [startedAt] = useState(() => Date.now());
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [status, setStatus] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!consent || submitState === "sending") {
      return;
    }

    setSubmitState("sending");
    setStatus("");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          contact,
          message,
          consent,
          website,
          startedAt,
          page: window.location.href,
        }),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
      };

      if (!response.ok || !result.ok) {
        throw new Error(result.message || "Не удалось отправить заявку.");
      }

      setSubmitState("success");
      setStatus(
        result.message ||
          "Спасибо, заявка отправлена. Я свяжусь с вами в ближайшее время."
      );
      setName("");
      setContact("");
      setMessage(initialMessage);
      setConsent(false);
    } catch (error) {
      setSubmitState("error");
      setStatus(
        error instanceof Error
          ? error.message
          : "Не удалось отправить заявку. Попробуйте еще раз или напишите мне в Telegram."
      );
    }
  };

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>
        <span>Имя</span>
        <input
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
      </label>

      <label>
        <span>Удобный способ связи</span>
        <input
          autoComplete="email tel username"
          value={contact}
          onChange={(event) => setContact(event.target.value)}
          placeholder="телефон, Telegram или Instagram"
          required
        />
      </label>

      <label>
        <span>Что снимаем</span>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={4}
        />
      </label>

      <label className="contact-form-trap" aria-hidden="true">
        <span>Сайт</span>
        <input
          autoComplete="off"
          tabIndex={-1}
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </label>

      <label className="contact-consent">
        <input
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          required
          type="checkbox"
        />
        <span>
          Я согласен(на) на обработку персональных данных и принимаю условия
          политики конфиденциальности.
        </span>
      </label>

      <div className="contact-legal-links">
        <a href="/consent" target="_blank" rel="noreferrer">
          Согласие на обработку персональных данных
        </a>
        <a href="/privacy" target="_blank" rel="noreferrer">
          Политика конфиденциальности
        </a>
      </div>

      <button disabled={submitState === "sending"} type="submit">
        {submitState === "sending" ? "Отправляю..." : "Оставить заявку"}
      </button>
      {status ? (
        <p className={`contact-status contact-status-${submitState}`}>
          {status}
        </p>
      ) : null}
    </form>
  );
}
