import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductDetails } from "@/api/product.api";
import AddToCartButton from "@/components/mycomponents/AddToCartButton";

async function ProductDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: product } = await getProductDetails(id);
  if (!product?._id) notFound();
  const images = [...new Set([product.imageCover, ...(product.images ?? [])])].filter(Boolean);
  return <main className="mx-auto grid w-full max-w-6xl gap-8 p-6 md:grid-cols-2">
    <div>
      <div className="relative h-80"><Image src={images[0]} alt={product.title} fill sizes="50vw" className="object-contain" /></div>
      <div className="mt-4 flex flex-wrap gap-3">{images.slice(1).map(image =>
        <div key={image} className="relative h-20 w-20"><Image src={image} alt={product.title} fill sizes="80px" className="object-contain" /></div>)}</div>
    </div>
    <section className="space-y-4">
      <Link href="/" className="text-sm underline">All products</Link>
      <h1 className="text-3xl font-bold">{product.title}</h1>
      <p>{product.description}</p>
      <p>Category · <Link className="underline" href={`/categories/${product.category._id}`}>{product.category.name}</Link></p>
      <p>Brand · <Link className="underline" href={`/brands/${product.brand._id}`}>{product.brand.name}</Link></p>
      <p>Rating · {product.ratingsAverage} / 5</p>
      <p className="text-xl font-semibold">{product.price} EGP</p>
      {product.quantity > 0 ? <AddToCartButton productId={product.id} /> : <p>Out of stock</p>}
    </section>
  </main>;
}
export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  return <Suspense fallback={<p className="p-6">Loading product…</p>}><ProductDetails params={params} /></Suspense>;
}
