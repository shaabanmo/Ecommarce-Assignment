import type { productDetailsRes, productRes } from "@/types/product.type";
import { notFound } from "next/navigation";

const base = "https://ecommerce.routemisr.com/api/v1/products";

export async function getAllProduct(): Promise<productRes> {
  const response = await fetch(base, { next: { revalidate: 60 } });
  if (!response.ok) throw new Error("Could not load products.");
  return response.json();
}

export async function getProductDetails(id: string): Promise<productDetailsRes> {
  const response = await fetch(`${base}/${encodeURIComponent(id)}`, { next: { revalidate: 60 } });
  if (response.status === 404) notFound();
  if (!response.ok) throw new Error("Could not load product.");
  return response.json();
}
