"use client";

import { FormEvent, useState } from "react";

export default function ContactForm({
  initialMessage = "",
}: {
  initialMessage?: string;
}) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState(initialMessage);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!consent) {
      return;
    }

    const text = [
      `Имя: ${name}`,
      `Контакт: ${contact}`,
      message ? `Что снимаем: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setStatus(
        "Заявка скопирована. Telegram откроется сейчас, останется вставить и отправить сообщение."
      );
    } catch {
      setStatus(
        "Telegram откроется сейчас. Если текст не скопировался, отправьте данные вручную."
      );
    }

    window.open("https://t.me/poetessabl", "_blank", "noopener,noreferrer");
  };

  return (
    <form className="contact-form" onSubmit={submit}>
      <label>
        <span>Имя</span>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
      </label>

      <label>
        <span>Удобный способ связи</span>
        <input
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

      <button type="submit">Оставить заявку</button>
      {status ? <p className="contact-status">{status}</p> : null}
    </form>
  );
}
