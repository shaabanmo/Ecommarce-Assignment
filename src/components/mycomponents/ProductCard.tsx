import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import type { products } from "@/types/product.type";
import AddToCartButton from "./AddToCartButton";

export default function ProductCard({ product, eager = false }: { product: products; eager?: boolean }) {
  return <article className="rounded-xl border p-4">
    <Link href={`/${product.id}`} className="block">
      <div className="relative mb-3 h-48">
        <Image loading={eager ? "eager" : "lazy"} src={product.imageCover} alt={product.title} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-contain" />
      </div>
      <p className="text-sm text-muted-foreground">{product.category?.name}</p>
      <h3 className="font-semibold">{product.title}</h3>
    </Link>
    <div className="mt-2 flex items-center gap-1 text-sm"><Star size={16} className="text-amber-500" /> {product.ratingsAverage}</div>
    <div className="mt-3 flex items-start justify-between gap-2">
      <span className="font-semibold">{product.priceAfterDiscount ?? product.price} EGP</span>
      <AddToCartButton productId={product.id} compact />
    </div>
  </article>;
}
