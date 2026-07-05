import fs from "node:fs";
import path from "node:path";
import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import CloseMenusOnNavigate from "../../CloseMenusOnNavigate";
import GalleryLightbox from "../../GalleryLightbox";
import PriceInquiryModal from "../../PriceInquiryModal";
import SessionInquiryChoice from "../../SessionInquiryChoice";
import { getPortfolioSession, portfolioSessions } from "../../portfolioData";

const imageExtensions = new Set([".jpg", ".jpeg", ".png", ".webp"]);

export function generateStaticParams() {
  return portfolioSessions.map((session) => ({ slug: session.slug }));
}

function getFolderImages(folder: string) {
  const folderPath = path.join(
    process.cwd(),
    "public",
    "images",
    "portfolio",
    folder
  );

  if (!fs.existsSync(folderPath)) {
    return [];
  }

  return fs
    .readdirSync(folderPath)
    .filter((file) => imageExtensions.has(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, "ru"))
    .map((file) => `/images/portfolio/${folder}/${file}`);
}

function SessionMenu() {
  return (
    <details className="session-menu">
      <summary aria-label="Открыть меню">
        <span></span>
        <span></span>
        <span></span>
      </summary>

      <div className="session-menu-list">
        <Link href="/#photo">Фотография</Link>
        <Link href="/#video">Видеосъемка</Link>
        <Link href="/#prices">Стоимость</Link>
        <Link href="/#reviews">Отзывы</Link>
        <Link href="/#contacts">Контакты</Link>
      </div>
    </details>
  );
}

export default async function PortfolioSessionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const session = getPortfolioSession(slug);

  if (!session) {
    return (
      <main className="session-page">
        <CloseMenusOnNavigate />
        <PriceInquiryModal />
        <nav className="session-nav">
          <Link className="session-back-link" href="/#photo">
            Назад
          </Link>
          <SessionMenu />
        </nav>
        <h1>Съемка не найдена</h1>
      </main>
    );
  }

  const folderImages = getFolderImages(session.folder);
  const images = [
    session.cover,
    ...folderImages.filter((image) => image !== session.cover),
  ];
  const isFamilySession = session.slug === "family-1";

  return (
    <main className="session-page">
      <CloseMenusOnNavigate />
      <PriceInquiryModal />
      <nav className="session-nav">
        <Link className="session-back-link" href="/#photo">
          Назад
        </Link>
        <SessionMenu />
      </nav>

      <section className="session-layout">
        <aside className="session-cover-block">
          <header className="session-head">
            <h1>{session.title}</h1>
          </header>

          <figure
            className={`session-cover ${isFamilySession ? "session-cover-legacy" : ""}`}
            style={
              {
                "--session-cover-aspect": session.coverAspect,
              } as CSSProperties
            }
          >
            {isFamilySession ? (
              <Image
                src={session.cover}
                alt={session.title}
                width={5790}
                height={3259}
                priority
                sizes="(max-width: 900px) 92vw, 34vw"
              />
            ) : (
              <Image
                src={session.cover}
                alt={session.title}
                fill
                priority
                sizes="(max-width: 900px) 92vw, 34vw"
              />
            )}
          </figure>

          <ul className="session-meta">
            {session.meta.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className="session-description">{session.description}</p>

          <SessionInquiryChoice
            initialMessage={`Заявка на съемку: ${session.title}`}
          />
        </aside>

        <div className="session-content">
          <GalleryLightbox
            images={images}
            thumbnailStartIndex={images.length > 1 ? 1 : 0}
            title={session.title}
          />
        </div>
      </section>
    </main>
  );
}
