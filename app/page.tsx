const photoSections = [
  {
    id: "portrait",
    title: "Портрет",
    description:
      "Женственный, естественный и живой портрет. Без сложного позирования. Только вы, ваши эмоции и красивый свет.",
    images: [
      "/images/1.jpg",
      "/images/2.jpg",
      "/images/3.jpg",
      "/images/4.jpg",
      "/images/5.jpg",
      "/images/6.jpg",
    ],
  },

  {
    id: "love-story",
    title: "Love Story",
    description:
      "История о вас двоих. Смех, взгляды, прикосновения и настоящее чувство без постановки.",
    images: [
      "/images/7.jpg",
      "/images/8.jpg",
      "/images/9.jpg",
      "/images/10.jpg",
      "/images/11.jpg",
      "/images/12.jpg",
      "/images/13.jpg",
    ],
  },

  {
    id: "family",
    title: "Семейная съемка",
    description:
      "Теплые воспоминания о вашей семье. Настоящие эмоции вместо искусственных улыбок.",
    images: [
      "/images/14.jpg",
      "/images/15.jpg",
      "/images/16.jpg",
      "/images/17.jpg",
      "/images/18.jpg",
    ],
  },

  {
    id: "holiday",
    title: "Праздники",
    description:
      "Дни рождения, вечеринки, семейные события и любые моменты, которые хочется сохранить.",
    images: [
      "/images/19.jpg",
      "/images/20.jpg",
      "/images/21.jpg",
      "/images/22.jpg",
      "/images/23.jpg",
    ],
  },
];

const videoServices = [
  "Свадебный фильм",
  "Событие",
  "Репортаж",
];

export default function Home() {
  return (
    <main>

      <header className="site-header">

        <a className="brand" href="/">

          <span>Мария Веретельник</span>

          <small>photography & films</small>

        </a>

        <nav className="nav">
  <a href="#photo">Фотография</a>
  <a href="#video">Видеосъемка</a>
  <a href="#prices">Стоимость</a>
  <a href="#reviews">Отзывы</a>
  <a href="#contacts">Контакты</a>
</nav>

      </header>

      <section className="hero">

        <div className="hero-content">

         
          <h1 className="hero-title">

            Мария

            <br />

            Веретельник

          </h1>

          <p className="hero-subtitle">
  СНимаю в Москве и за ее пределами
</p>

          <p className="hero-description">

            Ловлю ваши эмоции и искренность.

            Помогаю увидеть себя красивыми,

            настоящими и счастливыми.

            Моя цель — рассказать историю,

            к которой захочется возвращаться.

          </p>

          <div className="hero-actions">

            <a
              className="hero-button"
              href="#portfolio"
            >
              Смотреть портфолио
            </a>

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
        className="about"
        id="about"
      >

        <div className="about-label">

          Обо мне

        </div>

        <div className="about-text">

          <h2>

            На съемке можно быть собой.

            </h2>

          <p>

            Меня зовут Маша.

            Я фотограф и видеограф.

            Для меня съемка —

            это не про позирование,

            а про чувства,

            атмосферу и доверие.

          </p>

          <p>

            Мне важно,

            чтобы рядом со мной

            человек чувствовал

            спокойствие.

            Именно тогда

            рождаются самые

            красивые кадры.

          </p>

        </div>

      </section>

      <section
  className="portfolio"
  id="photo"
>

        {photoSections.map((section) => (

<section
  key={section.id}
  className={`photo-story ${
    section.id === "love-story" || section.id === "holiday"
      ? "reverse"
      : ""
  }`}
>

            <div className="story-info">

              <h2>

                {section.title}

              </h2>

              <p>

                {section.description}

              </p>

            </div>

            <div className={`story-gallery ${section.id}`}>

  {section.id === "portrait" ? (
    <>
      <div className="portrait-top">
        <figure className="story-image"><img src={section.images[0]} alt="" /></figure>
        <figure className="story-image"><img src={section.images[1]} alt="" /></figure>
        <figure className="story-image"><img src={section.images[2]} alt="" /></figure>
      </div>

      <div className="portrait-bottom">
        <figure className="story-image"><img src={section.images[3]} alt="" /></figure>
        <figure className="story-image"><img src={section.images[4]} alt="" /></figure>
      </div>
    </>
  ) : section.id === "love-story" ? (
    <>
      <div className="love-top">
        <figure className="story-image"><img src={section.images[0]} alt="" /></figure>
        <figure className="story-image"><img src={section.images[1]} alt="" /></figure>
      </div>

      <div className="love-bottom">
        <figure className="story-image"><img src={section.images[2]} alt="" /></figure>
        <figure className="story-image"><img src={section.images[3]} alt="" /></figure>
        <figure className="story-image"><img src={section.images[4]} alt="" /></figure>
      </div>
    </>
  ) : section.id === "family" ? (
    <>
      <div className="portrait-top">
        <figure className="story-image"><img src={section.images[0]} alt="" /></figure>
        <figure className="story-image"><img src={section.images[1]} alt="" /></figure>
        <figure className="story-image"><img src={section.images[2]} alt="" /></figure>
      </div>

      <div className="portrait-bottom">
        <figure className="story-image"><img src={section.images[3]} alt="" /></figure>
        <figure className="story-image"><img src={section.images[4]} alt="" /></figure>
      </div>
    </>
  ) : section.id === "holiday" ? (
    <>
      <div className="love-top">
        <figure className="story-image"><img src={section.images[0]} alt="" /></figure>
        <figure className="story-image"><img src={section.images[1]} alt="" /></figure>
      </div>

      <div className="love-bottom">
        <figure className="story-image"><img src={section.images[2]} alt="" /></figure>
        <figure className="story-image"><img src={section.images[3]} alt="" /></figure>
        <figure className="story-image"><img src={section.images[4]} alt="" /></figure>
      </div>
    </>
  ) : null}

  <div className="mobile-gallery">
    {section.images.map((image, index) => (
      <figure
        key={image}
        className={`story-image ${index < 4 ? "mobile-vertical" : "mobile-horizontal"}`}
      >
        <img src={image} alt={section.title} />
      </figure>
    ))}
  </div>

</div>
    

          </section>

        ))}

      </section>
      <section className="video-section" id="video">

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

    <p>Стоимость</p>

    <h2 className="price-title">
  Стоимость видеосъемки
</h2>

  </div>

  <div className="price-grid photo-prices">

    <article className="price-card small">

      <p>1 час</p>

      <h3>6 000 ₽</h3>

      <span>
        Портретная съемка,
        прогулка,
        небольшой репортаж.
      </span>

    </article>

    <article className="price-card featured small">

      <p>2 часа</p>

      <h3>10 000 ₽</h3>

      <span>
        Самый популярный
        формат съемки.
      </span>

    </article>

    <article className="price-card small">

      <p>Каждый следующий час</p>

      <h3>4 500 ₽</h3>

      <span>
        Можно продлить съемку,
        если хочется больше
        красивых кадров.
      </span>

    </article>

  </div>

  <div className="section-head video-price-head">

<h2>
  Видеосъемка
</h2>

</div>

  <div className="price-grid video-prices">

    <article className="price-card featured small">

      <p>Видеосъемка события</p>

      <h3>3 000 ₽ / час</h3>

      <span>
        Только исходники.
        От 2 часов.
        Материал загружается
        на Яндекс.Диск.
      </span>

    </article>

    <article className="price-card small">

      <p>Полный свадебный день</p>

      <h3>40 000 ₽</h3>

      <span>
        Съемка полного свадебного дня:
        сборы, церемония,
        прогулка, банкет.
        Готовый свадебный фильм.
      </span>

    </article>

    <article className="price-card featured small">

      <p>Клип / реклама / мероприятие</p>

      <h3>По запросу</h3>

      <span>
        Индивидуальный расчет
        стоимости в зависимости
        от задачи и объема съемки.
      </span>

    </article>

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

  <p className="contacts-label">

    Контакты

  </p>

  <h2>

    Давайте создадим
    историю,
    к которой
    захочется
    возвращаться.

  </h2>

</div>

<div className="contacts-list">

  <a
    href="https://t.me/poetessabl"
    target="_blank"
  >

    Telegram
    @poetessabl

  </a>

  <a
    href="https://instagram.com/masha_vereteno"
    target="_blank"
  >

    Instagram
    @masha_vereteno

  </a>

  <a
    href="tel:+79831745358"
  >

    +7 983 174-53-58

  </a>

</div>

</section>
<footer className="footer">

<p>

  Маша Веретено

</p>

<span>

  Photography & Films · Москва

</span>

</footer>

</main>

);
}