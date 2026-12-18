export interface ServiceCategory {
  number: number;
  title: string;
  description: string;
  items: string[];
}

export interface TextRun {
  text: string;
  bold?: boolean;
  italic?: boolean;
}

export type Paragraph = TextRun[];

export interface DienstenCategory {
  id: string;
  number: number;
  slug: string;
  title: string;
  intro: string;
}

export interface DienstItem {
  id: string;
  slug: string;
  categorySlug: string;
  title: string;
  shortDescription: string;
  body: Paragraph[];
}

export interface Project {
  title: string;
  description: string;
  category: string;
  duration: string;
  testimonial: string;
  author: string;
  image: string;
}

export interface Testimonial {
  quote: string;
  author: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface HomeContent {
  hero: {
    title: string;
    description: string;
    cta: string;
    floatingQuote: string;
    floatingAuthor: string;
  };
  about: {
    badge: string;
    title: string;
    paragraph: string;
    ctaQuestionLabel: string;
    ctaWhatsapp: string;
    ctaGeneralLabel: string;
    ctaContact: string;
  };
  stats: Array<{ value: string; title: string; description: string }>;
  services: {
    badge: string;
    title: string;
    description: string;
    viewAll: string;
    requestQuote: string;
    categories: ServiceCategory[];
  };
  ourWork: {
    badge: string;
    title: string;
    description: string;
    projects: Project[];
  };
  testimonials: {
    badge: string;
    title: string;
    description: string;
    items: Testimonial[];
  };
  faq: {
    badge: string;
    title: string;
    description: string;
    cta: string;
    items: FaqItem[];
  };
  contact: {
    badge: string;
    title: string;
    description: string;
    /** Used on the service category and service detail pages when it differs from the home page text (the original FR site words it differently there). */
    serviceDescription?: string;
    emailLabel: string;
    phoneLabel: string;
    followUsLabel: string;
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      /** Example number in the format visitors of this language expect. */
      phonePlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      successMessage: string;
      errorMessage: string;
      networkError: string;
      fileLabel: string;
      /** Shown inside the empty file box; keep the limits in sync with src/lib/contact-attachment.ts. */
      fileHint: string;
      fileRemove: string;
      fileTooLarge: string;
      fileTypeError: string;
      fileTooMany: string;
    };
  };
}
