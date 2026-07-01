import Link from "next/link";
import ScrollState from "./ScrollState";
import ContactForm from "./ContactForm";
import PriceInquiryModal from "./PriceInquiryModal";
import { portfolioSections, portfolioSessions } from "./portfolioData";

const videoServices = [
  "Свадебный фильм",
  "Событие",
  "Репортаж",
];

export default function Home() {
  return (
    <main id="top">
      <ScrollState />
      <PriceInquiryModal />

      <header className="site-header">

        <a className="brand" href="#top" aria-label="Наверх">

          <img src="/images/logo-mv-frame.png" alt="Мария Веретельник" />
          <span>:&nbsp;Фотография&nbsp;и&nbsp;видео&nbsp;·&nbsp;Москва&nbsp;/&nbsp;мир</span>

        </a>

        <nav className="nav">
  <a className="nav-home" href="#top">Наверх</a>
  <a href="#photo">Фотография</a>
  <a href="#video">Видеосъемка</a>
  <a href="#prices">Стоимость</a>
  <a href="#reviews">Отзывы</a>
  <a href="#contacts">Контакты</a>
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
            <a href="#prices">Стоимость</a>
            <a href="#reviews">Отзывы</a>
            <a href="#contacts">Контакты</a>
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

            <h2>Снимаю вас влюбленными глазами</h2>

            <p>
              Меня зовут Маша. Я фотограф и видеограф. Для меня съемка — это не про позирование, а про чувства, атмосферу и доверие.
            </p>

            <p>
              Мне важно, чтобы рядом со мной человек чувствовал спокойствие. Именно тогда рождаются самые красивые кадры.
            </p>

          </div>

        </div>

        <div className="hero-image">

          <img
            src="/images/hero.jpg"
            alt="Мария Веретельник"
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
  className={`photo-story ${
    section.id === "love-story" || section.id === "holiday"
      ? "reverse"
      : ""
  }`}
>

            <div className="story-info">

              <h2>{section.title}</h2>

              <p>{section.description}</p>

            </div>

            <div className={`story-gallery session-cards ${section.id}`}>
              {sessions.map((session) => (
                <Link
                  className="session-card"
                  href={`/portfolio/${session.slug}`}
                  key={session.slug}
                >
                  <figure>
                    <img src={session.cover} alt={session.title} />
                    <div className="session-card-overlay" aria-hidden="true">
                      <p>{session.description}</p>
                      <em>Открыть съемку</em>
                    </div>
                  </figure>
                  <h3>{session.title}</h3>
                  <p>{session.description}</p>
                </Link>
              ))}
            </div>

          </section>
          );
        })}

      </section>      <section className="video-section" id="video">

<div className="section-head">

  <p>Видео</p>

  <h2>Фильмы о событиях</h2>

</div>

<div className="video-grid">

  {videoServices.map((title, index) => (

    <article
      className="video-card"
      key={title}
    >

      <span>

        0{index + 1}

      </span>

      <h3>

        {title}

      </h3>

      <p>

        Здесь будет встроено видео
        с YouTube.

      </p>

    </article>

  ))}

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

    <img
      src="/images/review1.jpg"
      alt="Отзыв"
    />

  </article>

  <article className="review-card">

    <img
      src="/images/review2.jpg"
      alt="Отзыв"
    />

  </article>

  <article className="review-card">

    <img
      src="/images/review3.jpg"
      alt="Отзыв"
    />

  </article>

  <article className="review-card">

    <img
      src="/images/review4.jpg"
      alt="Отзыв"
    />

  </article>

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
      Telegram @poetessabl
    </a>

    <a href="https://www.instagram.com/masha_vereteno?igsh=bWRqeXFoYTd1eGJi" target="_blank" rel="noreferrer">
      Instagram @masha_vereteno
    </a>

    <a href="tel:+79831745358">
      +7 983 174-53-58
    </a>

  </div>
  </div>

  <div className="contacts-column">
    <p className="contacts-subtitle">Оставить заявку</p>
  <ContactForm />
  </div>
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
