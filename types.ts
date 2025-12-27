
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  subscriptionPrice: number;
  image: string;
  category: string;
  rating: number;
  reviewsCount: number;
  benefits: string[];
  description: string;
  ingredients: { name: string; amount: string; benefit: string }[];
  isBundle?: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  petName: string;
  verified: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
  subscription: boolean;
}
