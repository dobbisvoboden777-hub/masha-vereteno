"use client";

import { MouseEvent, useEffect, useState } from "react";
import ContactForm from "./ContactForm";

function getInquiryText(card: HTMLElement) {
  const explicit = card.dataset.inquiry?.trim();

  if (explicit) {
    return explicit;
  }

  const name = card.querySelector("p")?.textContent?.trim() || "";
  const normalized = name.toLowerCase();

  if (normalized.includes("монтаж")) {
    return "Меня интересует монтаж видео...";
  }

  if (normalized.includes("видеосъемка")) {
    return "Меня интересует видеосъемка события...";
  }

  if (normalized.includes("свадебный")) {
    return "Меня интересует полный свадебный день...";
  }

  if (normalized.includes("следующий")) {
    return "Фотосессия, дополнительное время...";
  }

  if (name) {
    return `Фотосессия ${name.toLowerCase()}`;
  }

  return "";
}

export default function PriceInquiryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const onClick = (event: globalThis.MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const trigger = target?.closest<HTMLElement>(".price-card, .inquiry-trigger");

      if (!trigger) {
        return;
      }

      event.preventDefault();
      setMessage(getInquiryText(trigger));
      setIsOpen(true);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const closeOnBackdrop = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      setIsOpen(false);
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="inquiry-modal" onClick={closeOnBackdrop}>
      <div className="inquiry-modal-panel" role="dialog" aria-modal="true">
        <button
          className="inquiry-modal-close"
          onClick={() => setIsOpen(false)}
          type="button"
        >
          Закрыть
        </button>
        <p>Заявка</p>
        <ContactForm initialMessage={message} key={message} />
      </div>
    </div>
  );
}
