import { Suspense } from "react";
import { CatalogList } from "@/components/mycomponents/CatalogPages";
export default function BrandsPage() {
  return <Suspense fallback={<p className="p-6">Loading brands…</p>}><CatalogList kind="brands" /></Suspense>;
}
