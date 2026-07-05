"use client";

import { MouseEvent, useState } from "react";
import ContactForm from "./ContactForm";

export default function SessionInquiryChoice({
  initialMessage,
}: {
  initialMessage: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const closeOnBackdrop = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      setIsOpen(false);
      setShowForm(false);
    }
  };

  return (
    <>
      <button
        className="session-inquiry"
        onClick={() => setIsOpen(true)}
        type="button"
      >
        Обсудить съемку
      </button>

      {isOpen ? (
        <div className="session-choice-modal" onClick={closeOnBackdrop}>
          <div className="session-choice-panel" role="dialog" aria-modal="true">
            <button
              className="inquiry-modal-close"
              onClick={() => {
                setIsOpen(false);
                setShowForm(false);
              }}
              type="button"
            >
              Закрыть
            </button>

            {!showForm ? (
              <>
                <p className="session-choice-title">Как вам удобнее?</p>
                <div className="session-choice-actions">
                  <a
                    className="session-choice-link"
                    href="https://t.me/poetessabl"
                    rel="noreferrer"
                    target="_blank"
                  >
                    Написать в Telegram
                  </a>
                  <button
                    className="session-choice-link"
                    onClick={() => setShowForm(true)}
                    type="button"
                  >
                    Оставить заявку
                  </button>
                </div>
              </>
            ) : (
              <>
                <p className="session-choice-title">Оставить заявку</p>
                <p className="session-choice-note">
                  Оставьте контакты, и я сама свяжусь с вами.
                </p>
                <ContactForm initialMessage={initialMessage} />
              </>
            )}
          </div>
        </div>
      ) : null}
    </>
  );
}
