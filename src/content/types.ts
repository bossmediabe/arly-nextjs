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
    emailLabel: string;
    phoneLabel: string;
    followUsLabel: string;
    form: {
      name: string;
      email: string;
      phone: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      fileLabel: string;
      fileHint: string;
    };
  };
}
