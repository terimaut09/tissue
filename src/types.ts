export interface TissueProduct {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  features: string[];
  softnessRating: number; // out of 5
  absorbencyRating: number; // out of 5
  bgColor: string; // Tailwind class background color
  accentColor: string; // Hex or tailwind color
  imagePlaceholderId: 'box' | 'toilet-role' | 'kitchen-roll' | 'napkins';
}

export interface CategoryCardProps {
  id: string;
  title: string;
  description: string;
  badge: string;
  softness: string;
  absorbency: string;
  composition: string;
  svgType: 'box' | 'toilet-role' | 'kitchen-roll' | 'napkins';
  isPopular?: boolean;
}

export interface LifestyleItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tag: string;
}

export interface PremiumFeature {
  id: string;
  title: string;
  description: string;
  iconName: 'Sparkles' | 'Droplet' | 'Leaf' | 'HeartHandshake' | 'PackageCheck';
}
