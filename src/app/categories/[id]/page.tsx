import { Suspense } from "react";
import { CatalogDetail } from "@/components/mycomponents/CatalogPages";
export default function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  return <Suspense fallback={<p className="p-6">Loading category…</p>}><CatalogDetail kind="categories" params={params} /></Suspense>;
}
