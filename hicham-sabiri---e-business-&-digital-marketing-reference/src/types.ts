export type Language = 'en' | 'fr';

export interface ContentSection {
  title: string;
  subtitle?: string;
  content: string[];
}

export interface PageContent {
  hero: {
    title: string;
    subtitle: string;
    badge?: string;
    email?: string;
    linkedin?: string;
    image?: string;
  };
  sections: ContentSection[];
}

export interface SiteContent {
  home: PageContent;
  ebusiness: PageContent;
  marketing: PageContent;
  nav: {
    home: string;
    ebusiness: string;
    marketing: string;
  };
}
