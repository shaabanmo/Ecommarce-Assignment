import { Suspense } from "react";
import { CatalogDetail } from "@/components/mycomponents/CatalogPages";
export default function BrandPage({ params }: { params: Promise<{ id: string }> }) {
  return <Suspense fallback={<p className="p-6">Loading brand…</p>}><CatalogDetail kind="brands" params={params} /></Suspense>;
}
