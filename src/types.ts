export interface Product {
  id: string;
  name: string;
  scientificName: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  videoUrl?: string;
  mfgVideoUrl?: string; // Manufacturing/Advertisement video
  threeDImageUrl?: string; // Custom image applied to the 3D interactive model label/texture
  benefits: string[];
  ingredients: string[];
  directions: string;
  nutritionFacts: Record<string, string>;
  isFlashSale?: boolean;
  discountPercent?: number;
  isBestSeller?: boolean;
  isTrending?: boolean;
  isNew?: boolean;
  availability: 'in-stock' | 'low-stock' | 'out-of-stock';
  brand: string;
}

export interface Category {
  id: string;
  name: string;
  iconName: string; // Lucide icon identifier
  count: number;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
  helpfulCount: number;
}

export interface Blog {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  readTime: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  zip: string;
  joinedDate: string;
  avatar: string;
}

export interface AdminSettings {
  siteName: string;
  tagline: string;
  mfgVideoUrl: string;
  heroVideoUrl: string;
  bannerText: string;
  bannerDiscount: string;
  themeColorPrimary: string;   // hex string e.g. #4F7C3A
  themeColorSecondary: string; // hex string e.g. #6F9F48
  themeColorAccent: string;    // hex string e.g. #C8A45A
  enableFloatingLeaves: boolean;
  enable3DRotation: boolean;
  enableInteractiveLights: boolean;
  enableFlashSale: boolean;
  contactAddress?: string;
  contactPhone?: string;
  contactEmail?: string;
  mapOfficeName?: string;
  mapCoordinates?: string;
  mapStatusText?: string;
}
