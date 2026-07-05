"use client";

import { useEffect, useState } from "react";

export type VideoItem = {
  title: string;
  src: string;
  poster?: string;
  orientation: "horizontal" | "vertical";
};

type LazyVideoProps = {
  video: VideoItem;
  videos?: VideoItem[];
  index?: number;
};

export default function LazyVideo({ video, videos, index = 0 }: LazyVideoProps) {
  const playlist = videos?.length ? videos : [video];
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(index);
  const currentVideo = playlist[currentIndex] ?? video;

  const openVideo = () => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const showPrevious = () => {
    setCurrentIndex((current) => (current - 1 + playlist.length) % playlist.length);
  };

  const showNext = () => {
    setCurrentIndex((current) => (current + 1) % playlist.length);
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        showNext();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, playlist.length]);

  return (
    <>
      <div className={`video-shell video-shell-${video.orientation}`}>
        <button
          className="video-poster"
          onClick={openVideo}
          style={video.poster ? { backgroundImage: `url(${video.poster})` } : undefined}
          type="button"
        >
          <span className="video-play" aria-hidden="true"></span>
        </button>
        <p className="video-title">{video.title}</p>
      </div>

      {isOpen ? (
        <div
          className="video-modal"
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={currentVideo.title}
        >
          <div
            className={`video-modal-panel video-modal-panel-${currentVideo.orientation}`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="video-modal-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close video"
              type="button"
            >
              x
            </button>
            <button
              className="video-modal-arrow video-modal-arrow-prev"
              onClick={showPrevious}
              aria-label="Previous video"
              type="button"
            >
              {"<"}
            </button>
            <video
              key={currentVideo.src}
              className="video-modal-player"
              controls
              autoPlay
              playsInline
              preload="metadata"
              poster={currentVideo.poster}
            >
              <source src={currentVideo.src} type="video/mp4" />
            </video>
            <button
              className="video-modal-arrow video-modal-arrow-next"
              onClick={showNext}
              aria-label="Next video"
              type="button"
            >
              {">"}
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
