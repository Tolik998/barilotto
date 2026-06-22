export type LocalizedText = {
  ru: string;
  kz: string;
};

export type MenuItem = {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  price: number; // in KZT
};

export type MenuCategory = {
  id: string;
  title: LocalizedText;
  icon: string; // lucide icon name
  items: MenuItem[];
};

export type SignatureDish = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  price: number;
  image: string;
};

export type Feature = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  icon: string;
};

export type DrinkCategory = {
  id: string;
  title: LocalizedText;
  items: {
    id: string;
    name: LocalizedText;
    description: LocalizedText;
    price: number;
  }[];
};

export type Testimonial = {
  id: string;
  name: string;
  text: LocalizedText;
  rating: number;
};

export type FaqItem = {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
};

export type GalleryImage = {
  id: string;
  prompt: string; // AI image generation prompt (English, photorealistic)
  alt: LocalizedText;
  category: "food" | "interior" | "terrace" | "bar" | "vip" | "grill";
};
