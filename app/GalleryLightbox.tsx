"use client";

import { MouseEvent, useCallback, useEffect, useState } from "react";
import Image from "next/image";

type Thumbnail = {
  image: string;
  index: number;
};

export default function GalleryLightbox({
  images,
  splitAfter,
  thumbnailStartIndex = 0,
  title,
}: {
  images: string[];
  splitAfter?: number;
  thumbnailStartIndex?: number;
  title: string;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const thumbnails = images
    .map((image, index) => ({ image, index }))
    .slice(thumbnailStartIndex);
  const sideThumbnails =
    splitAfter === undefined ? thumbnails : thumbnails.slice(0, splitAfter);
  const wideThumbnails =
    splitAfter === undefined ? [] : thumbnails.slice(splitAfter);

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? current : (current - 1 + images.length) % images.length
    );
  }, [images.length]);
  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? current : (current + 1) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, close, showNext, showPrevious]);

  const closeOnBackdrop = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      close();
    }
  };

  const renderThumbnails = (items: Thumbnail[], className: string) => (
    <div className={className} aria-label="Фотографии съемки">
      {items.map(({ image, index }) => (
        <button
          className="session-thumb"
          key={`${image}-${index}`}
          onClick={() => setActiveIndex(index)}
          type="button"
        >
          <Image
            src={image}
            alt={`${title}: фото ${index + 1}`}
            fill
            sizes="(max-width: 768px) 46vw, 140px"
          />
        </button>
      ))}
    </div>
  );

  return (
    <>
      {renderThumbnails(sideThumbnails, "session-thumbs session-thumbs-side")}
      {wideThumbnails.length > 0
        ? renderThumbnails(wideThumbnails, "session-thumbs session-thumbs-wide")
        : null}

      {activeIndex !== null ? (
        <div
          className="lightbox"
          onClick={closeOnBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Просмотр фотографии"
        >
          <button
            className="lightbox-prev"
            onClick={showPrevious}
            type="button"
            aria-label="Предыдущее фото"
          >
            ←
          </button>
          <span className="lightbox-image-wrap">
            <Image
              src={images[activeIndex]}
              alt={`${title}: фото ${activeIndex + 1}`}
              fill
              sizes="86vw"
            />
          </span>
          <button
            className="lightbox-next"
            onClick={showNext}
            type="button"
            aria-label="Следующее фото"
          >
            →
          </button>
        </div>
      ) : null}
    </>
  );
}
