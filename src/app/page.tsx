import { Suspense } from "react";
import FeatureProduct from "@/components/mycomponents/FeatureProduct";
export default function HomePage() {
  return <main className="mx-auto w-full max-w-7xl p-6">
    <h1 className="mb-4 text-3xl font-bold">Featured products</h1>
    <Suspense fallback={<p>Loading products…</p>}><FeatureProduct /></Suspense>
  </main>;
}
