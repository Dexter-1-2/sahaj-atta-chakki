import type { Product, TrustFeature, GalleryImage, Testimonial } from "../types";

export const products: Product[] = [
  {
    id: "mp306",
    name: "MP 306 Wheat Atta",
    nameHindi: "गेहूं आटा",
    price: 45,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=800&q=80",
    description: "Stone-ground from premium MP 306 wheat for soft, fluffy rotis.",
  },
  {
    id: "jow",
    name: "Jow Flour",
    nameHindi: "जौ का आटा",
    price: 50,
    unit: "kg",
    image: "/images/products/jow-flour.jpg",
    description: "Fibre-rich barley flour, freshly milled for a wholesome diet.",
  },
  {
    id: "jowar",
    name: "Jowar Flour",
    nameHindi: "ज्वार का आटा",
    price: 60,
    unit: "kg",
    image: "/images/products/jowar-flour.jpg",
    description: "Gluten-free sorghum flour, a traditional staple ground fresh daily.",
  },
  {
    id: "ragi",
    name: "Ragi Flour",
    nameHindi: "रागी का आटा",
    price: 80,
    unit: "kg",
    image: "/images/products/ragi-flour.jpg",
    description: "Calcium-rich finger millet flour for healthy everyday meals.",
  },
  {
    id: "chana",
    name: "Chana Flour",
    nameHindi: "चना का आटा",
    price: 100,
    unit: "kg",
    image: "/images/products/chana-flour.jpg",
    description: "Protein-packed gram flour ground from select roasted chana.",
  },
  {
    id: "besan",
    name: "Besan",
    nameHindi: "बेसन",
    price: 110,
    unit: "kg",
    image: "/images/products/besan.jpg",
    description: "Fine, aromatic gram flour perfect for pakoras and sweets.",
  },
  {
    id: "bajra",
    name: "Bajra Flour",
    nameHindi: "बाजरे का आटा",
    price: 40,
    unit: "kg",
    image: "/images/products/bajra-flour.jpg",
    description: "Winter-favourite pearl millet flour, ground coarse and fresh.",
  },
  {
    id: "makka",
    name: "Makka Flour",
    nameHindi: "मक्के का आटा",
    price: 60,
    unit: "kg",
    image: "/images/products/makka-flour.jpg",
    description: "Sweet corn flour, stone-milled fresh for makki di roti.",
  },
];

export const trustFeatures: TrustFeature[] = [
  { id: "purity", icon: "Wheat", title: "100% Purity Guaranteed", description: "Every batch is checked for purity, with nothing added and nothing hidden." },
  { id: "fresh", icon: "Leaf", title: "Freshly Ground Daily", description: "We grind in small batches each morning so flour never sits and ages." },
  { id: "grains", icon: "Award", title: "Premium Quality Grains", description: "Sourced from trusted farms and sorted by hand before milling." },
  { id: "machines", icon: "Settings", title: "Modern Grinding Machines", description: "Precision mills that grind evenly while keeping every grain's nutrition." },
  { id: "hygiene", icon: "SprayCan", title: "Hygienic Processing", description: "A clean, dust-controlled mill room cleaned and sanitised every day." },
  { id: "trust", icon: "Heart", title: "Trusted by Local Families", description: "Generations of households in the neighbourhood rely on us weekly." },
];

export const whyChooseUs: TrustFeature[] = [
  { id: "pure", icon: "Wheat", title: "100% Pure", description: "No mixing, no shortcuts — just real grain, milled honestly." },
  { id: "fresh2", icon: "Sparkles", title: "Freshly Ground", description: "Milled to order so you always get atta at its best." },
  { id: "afford", icon: "IndianRupee", title: "Affordable Prices", description: "Honest, transparent pricing on every single product." },
  { id: "modern", icon: "Cog", title: "Modern Machines", description: "Efficient mills built for consistency, batch after batch." },
  { id: "experience", icon: "BadgeCheck", title: "Experienced Service", description: "Years of milling expertise behind every bag we hand over." },
  { id: "quality", icon: "ShieldCheck", title: "Trusted Quality", description: "The same standard, every visit, every single time." },
];

export const galleryImages: GalleryImage[] = [
  { id: "g1", src: "/images/gallery/shop-front.jpg", alt: "Sahaj Atta Chakki shop front at night, Sector 2 Rohtak", category: "Shop Front" },
  { id: "g2", src: "/images/gallery/storage-room.jpg", alt: "Stocked grain and flour storage room", category: "Storage Room" },
  { id: "g3", src: "/images/gallery/product-shelf.jpg", alt: "Packaged flour and grocery shelf", category: "Product Display" },
  { id: "g4", src: "/images/gallery/wheat-bags.jpg", alt: "Stacked premium wheat sacks ready for grinding", category: "Wheat Bags" },
  { id: "g5", src: "/images/gallery/shop-entrance.jpg", alt: "Sahaj Atta Chakki shop entrance with signage", category: "Shop Front" },
  { id: "g6", src: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=900&q=80", alt: "Premium quality wheat grains close-up", category: "Premium Grains" },
  { id: "g7", src: "https://images.unsplash.com/photo-1591985666643-1ecdf91d6f6c?auto=format&fit=crop&w=900&q=80", alt: "Fresh stone-ground flour close-up texture", category: "Fresh Flour" },
];

export const testimonials: Testimonial[] = [
  { id: "t1", name: "Renu Sharma", rating: 5, quote: "Fresh flour with excellent quality. Our rotis have never tasted softer.", location: "Local Resident" },
  { id: "t2", name: "Vikram Yadav", rating: 5, quote: "Best atta chakki in the area, hands down. Worth every rupee.", location: "Regular Customer" },
  { id: "t3", name: "Suman Devi", rating: 5, quote: "Affordable prices and hygienic service every single time we visit.", location: "Local Resident" },
];
