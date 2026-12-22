"use client";
import { useCallback, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
import { storeRequest } from "@/api/commerce.client";
import CashCheckout from "./CashCheckout";
import type { Cart } from "@/types/commerce.type";

export default function CartView() {
  const { status } = useSession();
  const [cart, setCart] = useState<Cart | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    const result = await storeRequest<{ cart: Cart | null }>("cart");
    if (result.cart?._id) sessionStorage.setItem("cartId", result.cart._id);
    else sessionStorage.removeItem("cartId");
    setCart(result.cart);
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (status === "authenticated") load().catch(error => { setMessage(error.message); setLoaded(true); });
  }, [status, load]);

  async function change(path: string, method: string, body?: object) {
    setBusy(true); setMessage("");
    try {
      await storeRequest(path, { method, ...(body ? { body: JSON.stringify(body) } : {}) });
      await load();
    } catch (error) { setMessage(error instanceof Error ? error.message : "Cart update failed."); }
    finally { setBusy(false); }
  }
  if (status === "loading") return <p className="p-6">Loading…</p>;
  if (status === "unauthenticated") return <p className="p-6"><Link href="/login" className="underline">Log in</Link> to view your cart.</p>;
  return <main className="mx-auto w-full max-w-4xl space-y-5 p-6">
    <h1 className="text-3xl font-bold">Your cart</h1>
    {message && <p role="status">{message}</p>}
    {!loaded && <p>Loading cart…</p>}
    {loaded && !message && !cart?.cartItems.length && <p>Your cart is empty. <Link href="/" className="underline">Browse products</Link></p>}
    {cart?.cartItems.map(item => <article key={item._id} className="flex flex-wrap items-center gap-4 rounded-xl border p-4">
      <div className="relative h-20 w-20">{item.product?.imageCover && <Image src={item.product.imageCover} alt={item.product.title} fill sizes="80px" className="object-contain" />}</div>
      <div className="flex-1"><Link href={`/${item.product?._id ?? item.product?.id}`} className="font-semibold underline">{item.product?.title ?? "Product"}</Link><p>{item.price} EGP</p></div>
      <div className="flex items-center gap-3">
        <button disabled={busy || item.count <= 1} onClick={() => change(`cart/${item.product._id}`, "PUT", { count: item.count - 1 })}>−</button>
        <span>{item.count}</span>
        <button disabled={busy} onClick={() => change(`cart/${item.product._id}`, "PUT", { count: item.count + 1 })}>+</button>
        <button disabled={busy} className="text-red-600" onClick={() => change(`cart/${item.product._id}`, "DELETE")}>Remove</button>
      </div>
    </article>)}
    {!!cart?.cartItems.length && <>
      <p className="text-xl font-semibold">Total · {cart.totalCartPrice} EGP</p>
      <button disabled={busy} className="underline" onClick={() => change("cart", "DELETE")}>Clear cart</button>
      {cart._id && <CashCheckout cartId={cart._id} onComplete={() => {
        setCart(null);
        setMessage("Cash order placed successfully.");
        void load().catch(() => setMessage("Order placed. Refresh to update your cart."));
      }} />}
    </>}
  </main>;
}
