export interface Product {
  id: string;
  name: string;
  nameHindi: string;
  price: number;
  unit: string;
  image: string;
  description: string;
}

export interface TrustFeature {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
  span?: "tall" | "wide" | "normal";
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  quote: string;
  location: string;
}
