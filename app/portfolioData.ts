export type PortfolioSession = {
  slug: string;
  category: "portrait" | "love-story" | "family" | "holiday";
  categoryTitle: string;
  title: string;
  description: string;
  cover: string;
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
    cover: "/images/1.jpg",
    folder: "alina",
    meta: ["1 час", "1 локация", "2 образа", "35+ фото"],
  },
  {
    slug: "nastya",
    category: "portrait",
    categoryTitle: "Портрет",
    title: "Настя",
    description:
      "Женственный портрет без сложного позирования и лишнего шума.",
    cover: "/images/2.jpg",
    folder: "nastya",
    meta: ["2 часа", "прогулка по городу", "3 образа", "60+ фото"],
  },
  {
    slug: "tanya",
    category: "portrait",
    categoryTitle: "Портрет",
    title: "Таня",
    description:
      "Съемка про естественность, свет и состояние внутри кадра.",
    cover: "/images/3.jpg",
    folder: "tanya",
    meta: ["1 час", "1 локация", "1-2 образа", "35+ фото"],
  },
  {
    slug: "love-story-1",
    category: "love-story",
    categoryTitle: "История любви",
    title: "История любви",
    description:
      "История двоих через прикосновения, смех и тихие моменты.",
    cover: "/images/7.jpg",
    folder: "love-story-1",
    meta: ["2 часа", "прогулка", "2 образа", "60+ фото"],
  },
  {
    slug: "love-story-2",
    category: "love-story",
    categoryTitle: "История любви",
    title: "Свадебная прогулка",
    description:
      "Если вас интересует не полный свадебный день, а именно прогулка в разрезе фотографии, я с удовольствием запечатлю один из важнейших моментов вашей жизни по стандартному тарифу.",
    cover: "/images/8.jpg",
    folder: "love-story-2",
    meta: ["2 часа", "свадебная прогулка", "1-2 локации", "60+ фото"],
  },
  {
    slug: "family-1",
    category: "family",
    categoryTitle: "Семейная съемка",
    title: "Семейная история",
    description:
      "Совместная прогулка или съемка у вас дома. Если участвуют детки, паузы на покушать и отдохнуть не входят в оплаченное время.",
    cover: "/images/14.jpg",
    folder: "family-1",
    meta: ["1-2 часа", "дом или прогулка", "мягкий темп", "35+ фото"],
  },
  {
    slug: "holiday-1",
    category: "holiday",
    categoryTitle: "Праздники",
    title: "Праздник",
    description:
      "Днем или ночью, на улице или в помещении. Количество гостей не имеет значения: каждый унесет с собой памятные кадры о событии.",
    cover: "/images/19.jpg",
    folder: "holiday-1",
    meta: [
      "от 2 часов",
      "любая локация",
      "репортаж и постановка",
      "фото всем гостям",
    ],
  },
];

export const portfolioSections = [
  {
    id: "portrait",
    title: "Портрет",
    description:
      "Три истории о женственности, естественности и живом взгляде. Без сложного позирования - только вы, состояние и красивый свет.",
  },
  {
    id: "love-story",
    title: "История любви",
    description:
      "Смех, взгляды, прикосновения и настоящее чувство без постановки.",
  },
  {
    id: "family",
    title: "Семейная съемка",
    description:
      "Совместная прогулка или съемка у вас дома - мягко, спокойно и с заботой о детях.",
  },
  {
    id: "holiday",
    title: "Праздники",
    description:
      "Репортажные и постановочные кадры о событии: днем или ночью, на улице или в помещении.",
  },
] as const;

export function getPortfolioSession(slug: string) {
  return portfolioSessions.find((session) => session.slug === slug);
}
