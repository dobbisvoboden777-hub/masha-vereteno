export type FaqItem = {
  question: string;
  answer: string;
};

export type ContractLink = {
  title: string;
  href: string;
  description?: string;
};

export type SeoPageConfig = {
  path: string;
  title: string;
  description: string;
};

export const futureFaqItems: FaqItem[] = [];

export const futureContractLinks: ContractLink[] = [];

export const futureSeoPages: SeoPageConfig[] = [];
