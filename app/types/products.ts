export interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  metalType?: string;
  materialType?: string;
  category: string;
  image: string;
  description: string;
  badge?: string;
  url?: string;
}
