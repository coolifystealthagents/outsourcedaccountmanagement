import customerSuccess from './customer-success-management-content.json';
import customerOnboarding from './customer-onboarding-content.json';

export type OwnerSheetBanner = {
  label: string;
  title: string;
  body: string;
  href: string;
  link: string;
};

export type OwnerSheetFaq = {
  q: string;
  a: readonly string[];
};

export type OwnerSheetArticle = {
  title: string;
  description: string;
  published: string;
  updated: string;
  readMinutes: number;
  heroImage?: string;
  layout: 'owner-sheet';
  intro: readonly string[];
  sections: ReadonlyArray<{ heading: string; paragraphs: readonly string[] }>;
  banners: readonly OwnerSheetBanner[];
  faqTitle?: string;
  faqs: readonly OwnerSheetFaq[];
  sources: ReadonlyArray<{ name: string; title?: string; url: string; date: string; note?: string }>;
};

export const ownerSheetArticles: Record<string, OwnerSheetArticle> = {
  'customer-success-management': customerSuccess as unknown as OwnerSheetArticle,
  'customer-onboarding': customerOnboarding as unknown as OwnerSheetArticle,
};
