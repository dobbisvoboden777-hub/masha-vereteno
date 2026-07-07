import Link from "next/link";
import Image from "next/image";
import fs from "node:fs";
import path from "node:path";
import CloseMenusOnNavigate from "./CloseMenusOnNavigate";
import LazyVideo, { type VideoItem } from "./LazyVideo";
import ScrollState from "./ScrollState";
import ContactForm from "./ContactForm";
import PriceInquiryModal from "./PriceInquiryModal";
import { portfolioSections, portfolioSessions } from "./portfolioData";

const videoExtensions = new Set([".mp4"]);
const videoTitles: Record<string, string> = {
  "video-horizontal-01": "У ЗАГСа",
  "video-horizontal-02": "Роспись и прогулка",
  "video-horizontal-03": "Выступление кавер-группы",
  "video-vertical-01": "Музыкальный фестиваль в лавандовых полях",
  "video-vertical-02": "Крымский оперный балл",
};

const faqItems = [
  {
    question: "Как забронировать дату?",
    answer:
      "Дата бронируется после внесения задатка. После этого я закрепляю дату за вами и мы фиксируем основные условия съемки.",
  },
  {
    question: "Вы работаете по договору?",
    answer:
      "Да, для свадебных и крупных съемок я работаю по договору. В нем прописываются дата, формат съемки, стоимость, сроки и условия переноса.",
  },
  {
    question: "Что входит в стоимость съемки?",
    answer:
      "В стоимость входит сама съемка, базовая обработка фотографий, подготовка материала к передаче и загрузка готовых файлов на облачный диск. Точный состав зависит от выбранного тарифа.",
  },
  {
    question: "Когда будут готовы фотографии?",
    answer:
      "Срок зависит от формата и объема съемки. Обычно первые кадры можно получить раньше, а полная серия передается в срок, который мы заранее обсуждаем.",
  },
  {
    question: "Можно ли заказать только видео?",
    answer: "Да, можно заказать отдельно видеосъемку или съемку фото + видео.",
  },
  {
    question: "Что если мы не умеем позировать?",
    answer:
      "Это нормально. Я подсказываю, как встать, куда посмотреть и что делать в кадре, чтобы съемка выглядела живой и естественной.",
  },
  {
    question: "Можно ли перенести съемку?",
    answer:
      "Да, перенос возможен по согласованию. Если новая дата свободна, мы подбираем другой день.",
  },
  {
    question: "Вы снимаете за пределами Москвы?",
    answer:
      "Да, возможны съемки в Москве, области и выездные съемки. Условия выезда обсуждаются отдельно.",
  },
  {
    question: "Как вы передаете готовые материалы?",
    answer:
      "Готовые фотографии и видео я передаю через облачный диск ссылкой, которую можно открыть с телефона или компьютера.",
  },
  {
    question: "Что важно знать про свет и лазеры на мероприятиях?",
    answer:
      "Если на площадке используются лазеры или световое оборудование, которое может повредить матрицу камеры, я оставляю за собой право не снимать в таких условиях или временно прекратить съемку до устранения риска.",
  },
];

function renderTextParagraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => <p key={paragraph}>{paragraph}</p>);
}

function getVideoItems(): VideoItem[] {
  const videosDir = path.join(process.cwd(), "public", "videos");
  const optimizedDir = path.join(videosDir, "optimized");
  const postersDir = path.join(videosDir, "posters");

  if (!fs.existsSync(videosDir) && !fs.existsSync(optimizedDir)) {
    return [];
  }

  const sourceDir = fs.existsSync(optimizedDir) ? optimizedDir : videosDir;
  const files = fs
    .readdirSync(sourceDir)
    .filter((file) => videoExtensions.has(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, "ru"));
  const hasNamedVertical = files.some((file) =>
    /vertical|vert|portrait/i.test(path.parse(file).name)
  );

  return files.map((file, index) => {
      const baseName = path.parse(file).name;
      const optimizedPath = path.join(optimizedDir, file);
      const posterWebpPath = path.join(postersDir, `${baseName}.webp`);
      const posterJpgPath = path.join(postersDir, `${baseName}.jpg`);
      const orientation = /vertical|vert|portrait/i.test(baseName)
        || (!hasNamedVertical && files.length === 5 && index >= 3)
        ? "vertical"
        : "horizontal";

      return {
        title:
          videoTitles[baseName] ??
          baseName
            .replace(/[-_]+/g, " ")
            .replace(/\b\w/g, (letter) => letter.toUpperCase()),
        src: fs.existsSync(optimizedPath)
          ? `/videos/optimized/${file}`
          : `/videos/${file}`,
        poster: fs.existsSync(posterWebpPath)
          ? `/videos/posters/${baseName}.webp`
          : fs.existsSync(posterJpgPath)
            ? `/videos/posters/${baseName}.jpg`
            : undefined,
        orientation,
      };
    });
}

export default function Home() {
  const videoItems = getVideoItems();
  const horizontalVideos = videoItems.filter(
    (video) => video.orientation === "horizontal"
  );
  const verticalVideos = videoItems.filter((video) => video.orientation === "vertical");
  const orderedMobileVideos = [...horizontalVideos, ...verticalVideos];

  return (
    <main id="top">
      <ScrollState />
      <CloseMenusOnNavigate />
      <PriceInquiryModal />

      <header className="site-header">

        <a className="brand" href="#top" aria-label="Наверх">

          <Image
            src="/images/logo-mv-frame.png"
            alt="Мария Веретельник"
            width={276}
            height={184}
            priority
            sizes="72px"
          />
          <span>:&nbsp;Фотография&nbsp;и&nbsp;видео&nbsp;·&nbsp;Москва&nbsp;/&nbsp;мир</span>

        </a>

        <nav className="nav">
  <a className="nav-home" href="#top">Наверх</a>
  <a href="#photo">Фотография</a>
  <a href="#video">Видеосъемка</a>
  <a href="#reviews">Отзывы</a>
  <a href="#prices">Стоимость</a>
  <a href="#contacts">Контакты</a>
  <a href="#faq">Вопросы</a>
</nav>

        <details className="mobile-menu">
          <summary aria-label="Открыть меню">
            <span></span>
            <span></span>
            <span></span>
          </summary>

          <nav className="mobile-nav">
            <a className="nav-home" href="#top">Наверх</a>
            <a href="#photo">Фотография</a>
            <a href="#video">Видеосъемка</a>
            <a href="#reviews">Отзывы</a>
            <a href="#prices">Стоимость</a>
            <a href="#contacts">Контакты</a>
            <a href="#faq">Вопросы</a>
          </nav>
        </details>

      </header>

      <section className="hero">

        <div className="hero-content">

         
          <h1 className="hero-title">

            Мария

            <br />

            Веретельник

          </h1>
          <div className="hero-about">

            <h2>Снимаю вас влюблёнными глазами</h2>

            <p>
              Меня зовут Маша. Я фотограф и видеограф.
            </p>

            <p>
              Достаточно наткнуться на случайную фотографию или включить видео из путешествия — и вдруг снова оказываешься там. Вспоминаешь не только место и людей, ты вспоминаешь себя, своё состояние: смех, любовь, легкость, чем был пропитан воздух, то, как ощущал себя в тот момент.
            </p>

          <p>
            Именно поэтому моя цель — сохранять не только события, но и состояние, которое вас наполняет в этот период, в этот момент.
          </p>

        </div>

        </div>

        <div className="hero-image">

          <Image
            src="/images/hero.jpg"
            alt="Мария Веретельник"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 46vw"
          />

        </div>

      </section>
      <section
  className="portfolio"
  id="photo"
>

        {portfolioSections.map((section) => {
          const sessions = portfolioSessions.filter(
            (session) => session.category === section.id
          );

          return (
<section
  key={section.id}
  className={`photo-story photo-story-${section.id} ${
    section.id === "love-story" || section.id === "holiday"
      ? "reverse"
      : ""
  }`}
>

            <div className="story-info">

              <h2>{section.title}</h2>

              {renderTextParagraphs(section.description)}

            </div>

            <div className={`story-gallery session-cards ${section.id}`}>
              {sessions.map((session) => (
                <Link
                  className="session-card"
                  href={`/portfolio/${session.slug}`}
                  key={session.slug}
                >
                  <figure>
                    <Image
                      src={session.cover}
                      alt={session.title}
                      fill
                      sizes="(max-width: 768px) 92vw, (max-width: 1200px) 42vw, 30vw"
                    />
                    <span className="session-card-view-label">Смотреть съемку →</span>
                  </figure>
                  <h3>{session.title}</h3>
                  <span className="session-card-link">Смотреть съемку →</span>
                </Link>
              ))}
            </div>

          </section>
          );
        })}

      </section>      <section className="video-section" id="video">

<div className="section-head">

  <p>Видео</p>

</div>

{videoItems.length > 0 ? (
  <div className="video-grid">
    <div className="video-column video-column-horizontal">
      {horizontalVideos.map((video) => (
        <LazyVideo
          key={video.src}
          video={video}
          videos={orderedMobileVideos}
          index={orderedMobileVideos.findIndex((item) => item.src === video.src)}
        />
      ))}
      {horizontalVideos.length < 4
        ? Array.from({ length: 4 - horizontalVideos.length }).map((_, index) => (
            <div
              className="video-placeholder"
              key={`video-placeholder-${index}`}
              aria-hidden="true"
            />
          ))
        : null}
    </div>

    <div className="video-column video-column-vertical">
      {verticalVideos.map((video) => (
        <LazyVideo
          key={video.src}
          video={video}
          videos={orderedMobileVideos}
          index={orderedMobileVideos.findIndex((item) => item.src === video.src)}
        />
      ))}
    </div>

    <div className="video-mobile-list">
      {orderedMobileVideos.map((video, index) => (
        <LazyVideo
          key={video.src}
          video={video}
          videos={orderedMobileVideos}
          index={index}
        />
      ))}
    </div>
  </div>
) : (
  <div className="video-empty" aria-hidden="true"></div>
)}

</section>



<section
  className="reviews"
  id="reviews"
>

<div className="section-head">

  <p>

    Отзывы

  </p>

  <h2>

    Что говорят
    мои клиенты

  </h2>

</div>

<div className="reviews-grid">

  <article className="review-card">

    <Image
      src="/images/review1.jpg"
      alt="Отзыв"
      width={1136}
      height={760}
      sizes="(max-width: 768px) 92vw, 24vw"
    />

  </article>

  <article className="review-card review-card-stack">

    <Image
      src="/images/review2.1.jpg"
      alt="Отзыв"
      width={1090}
      height={545}
      sizes="(max-width: 768px) 92vw, 24vw"
    />

    <Image
      src="/images/review2.jpg"
      alt="Отзыв"
      width={1094}
      height={547}
      sizes="(max-width: 768px) 92vw, 24vw"
    />

  </article>

  <article className="review-card">

    <Image
      src="/images/review3.jpg"
      alt="Отзыв"
      width={1128}
      height={1019}
      sizes="(max-width: 768px) 92vw, 24vw"
    />

  </article>

  <article className="review-card">

    <Image
      src="/images/review4.jpg"
      alt="Отзыв"
      width={1020}
      height={631}
      sizes="(max-width: 768px) 92vw, 24vw"
    />

  </article>

</div>

</section>



<section
  className="prices"
  id="prices"
>

  <div className="section-head">

    <h2 className="price-title">
  Стоимость фотосессии
</h2>

  </div>

  <div className="price-grid photo-prices">

    <a className="price-card small" href="#contacts">

      <p>1 час</p>

      <h3>6 000 ₽</h3>

      <span>
        Портретная съемка,
        прогулка,
        небольшой репортаж.
      </span>

    </a>

    <a className="price-card featured small" href="#contacts">

      <p>2 часа</p>

      <h3>10 000 ₽</h3>

      <span>
        Самый популярный
        формат съемки.
      </span>

    </a>

    <a className="price-card small" href="#contacts">

      <p>Каждый следующий час</p>

      <h3>4 500 ₽</h3>

      <span>
        Можно продлить съемку,
        если хочется больше
        красивых кадров.
      </span>

    </a>

  </div>

  <div className="section-head video-price-head">

<h2>
  Стоимость видеосъемки
</h2>

</div>

  <div className="price-grid video-prices">

    <a className="price-card featured small has-details" href="#contacts">

      <p>Видеосъемка события</p>

      <h3>3 000 ₽ / час</h3>

      <span>
        От 2 часов. Исходники отдаю в течение 2 дней на Яндекс.Диске.
      </span>

      <div className="price-details">
        <p>Подойдет для праздника, репортажа, прогулки или камерного события.</p>
      </div>

    </a>

    <a className="price-card small has-details" href="#contacts">

      <p>Полный свадебный день</p>

      <h3>40 000 ₽</h3>

      <span>
        Сборы, церемония, прогулка, банкет. Готовый свадебный фильм.
      </span>

      <div className="price-details">
        <p>Фильм до 20 минут отдаю в течение месяца. Два вертикальных коротких видео — в течение недели.</p>
      </div>

    </a>

    <a className="price-card featured small has-details" href="#contacts">

      <p>Монтаж</p>

      <h3>от 3 000 ₽</h3>

      <span>
        Отдельный монтаж роликов из вашего материала или съемки.
      </span>

      <div className="price-details">
        <p>Вертикальное видео до 30 секунд — от 2 000 ₽. Горизонтальный ролик около минуты — примерно от 5 000 ₽.</p>
      </div>

    </a>

  </div>

</section>



<section
className="contacts"
id="contacts"
>

<div>

  <p className="contacts-label">Контакты</p>

  <h2>
    Давайте создадим историю, к которой захочется возвращаться
  </h2>

</div>

<div className="contacts-panel">
  <div className="contacts-column">
    <p className="contacts-subtitle">Мои контакты</p>
  <div className="contacts-list">

    <a href="https://t.me/poetessabl" target="_blank" rel="noreferrer">
      Написать в Telegram
    </a>

    <a href="https://www.instagram.com/masha_vereteno?igsh=bWRqeXFoYTd1eGJi" target="_blank" rel="noreferrer">
      Написать в Instagram
    </a>

    <a href="tel:+79831745358">
      +7 983 174-53-58
    </a>

  </div>
  </div>

  <div className="contacts-column">
    <p className="contacts-subtitle">Обсудить съемку</p>
  <ContactForm />
  </div>
</div>

</section>

<section className="faq" id="faq">
  <div className="section-head">
    <p>Вопросы</p>
    <h2>Вопросы и ответы</h2>
  </div>

  <div className="faq-list">
    {faqItems.map((item) => (
      <details className="faq-item" key={item.question}>
        <summary>{item.question}</summary>
        <p>{item.answer}</p>
      </details>
    ))}
  </div>
</section>
<footer className="footer">

<p>

  Мария Веретельник

</p>

<span>

  Фотография и видеосъемка · Москва / мир

</span>

</footer>

</main>

);
}
