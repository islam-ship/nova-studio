export type PageId =
  | 'home'
  | 'portfolio'
  | 'services'
  | 'pricing'
  | 'about'
  | 'contact';

export type BusinessCategory =
  | 'All'
  | 'Restaurants'
  | 'Cafes'
  | 'Online Stores'
  | 'Local Businesses'
  | 'Personal Brands';

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  category: Exclude<BusinessCategory, 'All'>;
  year: string;
  location: string;
  summary: string;
  challenge: string;
  solution: string;
  image?: string;
  accentTone: string;
  metrics: ProjectMetric[];
  deliverables: string[];
  mockupHeadline: string;
  mockupSubline: string;
  mockupAction: string;
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface ServiceItem {
  index: string;
  title: string;
  audience: string;
  description: string;
  outcomes: string[];
  featured?: boolean;
}

export interface PricingTier {
  id: string;
  name: string;
  price: string;
  timeline: string;
  idealFor: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}
