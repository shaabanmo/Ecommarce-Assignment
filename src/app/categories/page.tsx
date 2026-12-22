import { Suspense } from "react";
import { CatalogList } from "@/components/mycomponents/CatalogPages";
export default function CategoriesPage() {
  return <Suspense fallback={<p className="p-6">Loading categories…</p>}><CatalogList kind="categories" /></Suspense>;
}
