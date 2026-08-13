export interface Product {
  id: string;
  name: string;
  origin: string;
  process: string;
  altitude: string;
  tastingNotes: string[];
  price: number;
  weight: string;
  description: string;
  image: string;
  roastLevel: 'Light' | 'Medium-Light' | 'Medium' | 'Medium-Dark';
  bestFor: ('Filter' | 'Espresso' | 'Omni')[];
  inStock: boolean;
  isFeatured?: boolean;
}

export type GrindOption = 'Whole Bean' | 'Espresso (Fine)' | 'Filter (Medium)' | 'French Press (Coarse)' | 'Aeropress (Medium-Fine)';

export interface CartItem {
  product: Product;
  quantity: number;
  grind: GrindOption;
}

export interface BrewStep {
  step: number;
  title: string;
  description: string;
  timeSeconds: number;
  waterGrams: number;
}

export interface BrewGuide {
  id: string;
  title: string;
  method: string;
  icon: string;
  ratio: string; // e.g. "1:15"
  defaultCoffeeGrams: number;
  grindSize: string;
  waterTemp: string;
  totalTime: string;
  description: string;
  steps: BrewStep[];
  proTip: string;
}

export interface CafeLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  postalCode: string;
  hours: string;
  phone: string;
  features: string[];
  mapEmbedUrl: string;
}

export interface SubscriptionConfig {
  bagCount: number; // 1, 2, or 4 bags
  frequency: 'Weekly' | 'Bi-Weekly' | 'Monthly';
  grind: GrindOption;
  selectedProductIds: string[];
}
