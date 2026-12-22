"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { addToCart } from "@/api/commerce.client";

export default function AddToCartButton({ productId, compact = false }: { productId: string; compact?: boolean }) {
  const { status } = useSession();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  async function add() {
    setBusy(true);
    setMessage("");
    try {
      const result = await addToCart(productId);
      if (typeof result.cartId === "string" && result.cartId) {
        sessionStorage.setItem("cartId", result.cartId);
        console.log("Cart ID:", result.cartId);
      }
      setMessage("Added to cart.");
    }
    catch (error) { setMessage(error instanceof Error ? error.message : "Could not add to cart."); }
    finally { setBusy(false); }
  }
  if (status === "unauthenticated") return <Link className="text-sm underline" href="/login">Log in to add</Link>;
  return <div>
    <button type="button" onClick={add} disabled={busy || status === "loading"} aria-label="Add to cart"
      className="inline-flex items-center gap-2 rounded-lg bg-black px-4 py-2 text-sm text-white disabled:opacity-50">
      <Plus size={18} />{!compact && (busy ? "Adding…" : "Add to cart")}
    </button>
    {message && <p role="status" className="mt-1 text-xs">{message}</p>}
  </div>;
}
