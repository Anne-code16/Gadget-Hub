export interface Product {
  id?: number;
  category:string;
  name: string;
  description: string;
  rating:string
  price: number;
  image_url: string;
  color?: string;
  created_at?: Date;
  updated_at?: Date;
}