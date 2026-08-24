export type Language = 'bn' | 'en';

export type WebsiteCategory = 'agency' | 'portfolio' | 'ecommerce' | 'blog';

export interface ServiceItem {
  id: string;
  iconName: string;
  titleBn: string;
  titleEn: string;
  descBn: string;
  descEn: string;
}

export interface PortfolioItem {
  id: string;
  titleBn: string;
  titleEn: string;
  categoryBn: string;
  categoryEn: string;
  image: string;
  link?: string;
  tag: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  roleBn: string;
  roleEn: string;
  feedbackBn: string;
  feedbackEn: string;
  avatar: string;
  rating: number;
}

export interface SiteConfig {
  siteNameBn: string;
  siteNameEn: string;
  heroTitleBn: string;
  heroTitleEn: string;
  heroSubtitleBn: string;
  heroSubtitleEn: string;
  primaryColor: string;
  category: WebsiteCategory;
}
