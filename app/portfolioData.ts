export type PortfolioSession = {
  slug: string;
  category: "portrait" | "love-story" | "family" | "holiday";
  categoryTitle: string;
  title: string;
  description: string;
  cover: string;
  coverAspect: string;
  folder: string;
  meta: string[];
};

export const portfolioSessions: PortfolioSession[] = [
  {
    slug: "alina",
    category: "portrait",
    categoryTitle: "Портрет",
    title: "Алина",
    description:
      "Портретная съемка о мягкости, спокойствии и живом взгляде.",
    cover: "/images/1.webp",
    coverAspect: "2 / 3",
    folder: "alina",
    meta: ["2 часа", "3 локации", "2 образа", "70+ фото"],
  },
  {
    slug: "nastya",
    category: "portrait",
    categoryTitle: "Портрет",
    title: "Настя",
    description:
      "Женственный портрет без сложного позирования и лишнего шума.",
    cover: "/images/2.webp",
    coverAspect: "2 / 3",
    folder: "nastya",
    meta: ["2 часа", "1 локация", "2 образа", "60+ фото"],
  },
  {
    slug: "tanya",
    category: "portrait",
    categoryTitle: "Портрет",
    title: "Таня",
    description:
      "Съемка про естественность, свет и состояние внутри кадра.",
    cover: "/images/3.webp",
    coverAspect: "2 / 3",
    folder: "tanya",
    meta: ["2 часа", "2 локации", "3 образа", "100+ фото"],
  },
  {
    slug: "love-story-1",
    category: "love-story",
    categoryTitle: "История любви",
    title: "История любви",
    description:
      "История двоих через прикосновения, смех и тихие моменты.",
    cover: "/images/7.webp",
    coverAspect: "3 / 2",
    folder: "love-story-1",
    meta: ["1 час", "1 локация", "1 образ", "40+ фото"],
  },
  {
    slug: "love-story-2",
    category: "love-story",
    categoryTitle: "История любви",
    title: "Свадебная прогулка",
    description:
      "Если вас интересует не полный свадебный день, а именно прогулка в разрезе фотографии, я с удовольствием запечатлю один из важнейших моментов вашей жизни по стандартному тарифу.",
    cover: "/images/8.webp",
    coverAspect: "3 / 2",
    folder: "love-story-2",
    meta: ["3 часа", "свадебная прогулка", "3 локации", "250+ фото"],
  },
  {
    slug: "family-1",
    category: "family",
    categoryTitle: "Семейная съемка",
    title: "Семейная история",
    description:
      "Совместная прогулка или съемка у вас дома. Если участвуют детки, паузы на покушать и отдохнуть не входят в оплаченное время.",
    cover: "/images/14.jpg",
    coverAspect: "auto",
    folder: "family-1",
    meta: ["1 час", "дома", "мягкий темп", "35+ фото"],
  },
  {
    slug: "holiday-1",
    category: "holiday",
    categoryTitle: "Праздники",
    title: "Праздник",
    description:
      "Днем или ночью, на улице или в помещении. Количество гостей не имеет значения: каждый унесет с собой памятные кадры о событии.",
    cover: "/images/19.webp",
    coverAspect: "3 / 2",
    folder: "holiday-1",
    meta: ["3 часа", "дом, двор", "репортаж и постановка", "250+ фото"],
  },
];

export const portfolioSections = [
  {
    id: "portrait",
    title: "Портрет",
    description:
      "Портретная съемка про состояние, мягкость и живой взгляд. Мы спокойно выбираем локацию, двигаемся без жесткого позирования и оставляем в кадре вас настоящими: с вашим темпом, настроением и красотой.",
  },
  {
    id: "love-story",
    title: "История любви",
    description:
      "История любви - это прогулка, прикосновения, смех и маленькие моменты между вами. Я мягко направляю, но не забираю у съемки естественность, чтобы кадры ощущались живыми, личными и близкими.",
  },
  {
    id: "family",
    title: "Семейная съемка",
    description:
      "Семейная съемка может пройти дома или на прогулке. Я оставляю пространство для детского темпа, пауз и настоящего взаимодействия, чтобы фотографии были теплыми, бережными и похожими именно на вашу семью.",
  },
  {
    id: "holiday",
    title: "Праздники",
    description:
      "Репортажные и постановочные кадры о событии: днем или ночью, на улице или в помещении. Я ловлю живые моменты, детали, гостей и атмосферу, а в нужный момент помогаю организовать красивые фотопаузы.",
  },
] as const;

export function getPortfolioSession(slug: string) {
  return portfolioSessions.find((session) => session.slug === slug);
}
