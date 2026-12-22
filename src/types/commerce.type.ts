import type { products } from "./product.type";

export interface CartItem {
  _id: string;
  product: products;
  count: number;
  price: number;
}
export interface Cart {
  _id: string;
  cartItems: CartItem[];
  totalCartPrice: number;
}
