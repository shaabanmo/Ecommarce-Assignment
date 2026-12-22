import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCatalogItem, getCatalogItems, getCatalogProducts, type CatalogKind } from "@/api/catalog.api";
import ProductCard from "./ProductCard";

export async function CatalogList({ kind }: { kind: CatalogKind }) {
  const items = await getCatalogItems(kind);
  return <main className="mx-auto w-full max-w-7xl p-6">
    <h1 className="mb-6 text-3xl font-bold capitalize">{kind}</h1>
    {items.length === 0 && <p>No {kind} found.</p>}
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
      {items.map(item => <Link key={item._id} href={`/${kind}/${item._id}`} className="rounded-xl border p-3 hover:bg-muted">
        <div className="relative mb-3 h-36">{item.image && <Image src={item.image} alt="" fill sizes="200px" className="object-contain" />}</div>
        <span className="font-medium">{item.name}</span>
      </Link>)}
    </div>
  </main>;
}

export async function CatalogDetail({ kind, params }: { kind: CatalogKind; params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getCatalogItem(kind, id);
  if (!item) notFound();
  const products = await getCatalogProducts(kind, id);
  return <main className="mx-auto w-full max-w-7xl p-6">
    <Link href={`/${kind}`} className="text-sm text-muted-foreground underline">All {kind}</Link>
    <h1 className="my-5 text-3xl font-bold">{item.name}</h1>
    <h2 className="mb-4 text-xl font-semibold">Products</h2>
    {products.length === 0 && <p>No products found.</p>}
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {products.map(product => <ProductCard key={product.id} product={product} />)}
    </div>
  </main>;
}
