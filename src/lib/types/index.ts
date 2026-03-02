export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServiceCard {
  icon: string;
  badge: string;
  qualifier?: string;
  title: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
  accentColor: 'primary' | 'secondary' | 'purple';
}

export interface ResultCard {
  number: string;
  title: string;
  description: string;
  color: 'primary' | 'secondary' | 'purple' | 'pink';
}

export interface PainPoint {
  icon: string;
  title: string;
  description: string;
}

export interface DiffCard {
  icon: string;
  title: string;
  description: string;
}

export interface IntegrationBadge {
  icon: string;
  name: string;
}

export interface AudienceTag {
  icon: string;
  name: string;
}

export interface JourneyStep {
  step: number;
  icon: string;
  title: string;
  timeline: string;
  description: string;
  details: string[];
  accentColor: 'primary' | 'secondary' | 'purple';
}

export interface UseCase {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export interface GrowthMetric {
  icon: string;
  number: string;
  title: string;
  description: string;
  accentColor: 'primary' | 'secondary' | 'purple';
}

export interface PricingTier {
  icon: string;
  title: string;
  description: string;
  features: string[];
  ctaText: string;
  priceId?: string;
  accentColor: 'primary' | 'secondary' | 'purple';
  popular?: boolean;
}

export interface InfraOption {
  icon: string;
  title: string;
  description: string;
  features: string[];
  recommended?: boolean;
}

export interface CapabilityBadge {
  icon: string;
  name: string;
}
