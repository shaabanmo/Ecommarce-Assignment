import type { Brand, Category, products } from "@/types/product.type";

const base = "https://ecommerce.routemisr.com/api/v1";
export type CatalogKind = "brands" | "categories";
export type CatalogItem = Brand | Category;

export async function getCatalogItems(kind: CatalogKind): Promise<CatalogItem[]> {
  const response = await fetch(`${base}/${kind}`, { next: { revalidate: 60 } });
  if (!response.ok) throw new Error(`Could not load ${kind}.`);
  const result: { data: CatalogItem[] } = await response.json();
  return result.data;
}

export async function getCatalogItem(kind: CatalogKind, id: string): Promise<CatalogItem | null> {
  const response = await fetch(`${base}/${kind}/${encodeURIComponent(id)}`, { next: { revalidate: 60 } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Could not load ${kind}.`);
  const result: { data: CatalogItem } = await response.json();
  return result.data;
}

export async function getCatalogProducts(kind: CatalogKind, id: string): Promise<products[]> {
  const query = new URLSearchParams({ [kind === "brands" ? "brand" : "category"]: id });
  const response = await fetch(`${base}/products?${query}`, { next: { revalidate: 60 } });
  if (!response.ok) throw new Error("Could not load products.");
  const result: { data: products[] } = await response.json();
  return result.data;
}
