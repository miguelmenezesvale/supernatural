
export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  tag?: string;
  inStock: boolean;
  variantId?: string;
}

export interface Collection {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
