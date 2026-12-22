"use client";
import { useState, type FormEvent } from "react";
import { storeRequest } from "@/api/commerce.client";

export default function CashCheckout({ cartId, onComplete }: {
  cartId: string;
  onComplete: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      await storeRequest("checkout", {
        method: "POST",
        body: JSON.stringify({
          cartId,
          paymentMethod: "cash",
          shippingAddress: {
            details: form.get("details"),
            phone: form.get("phone"),
            city: form.get("city"),
            postalCode: form.get("postalCode"),
          },
        }),
      });
      sessionStorage.removeItem("cartId");
      onComplete();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not place your order.");
    } finally {
      setBusy(false);
    }
  }

  return <form onSubmit={submit} className="grid gap-3 rounded-xl border p-4">
    <h2 className="text-xl font-semibold">Checkout</h2>
    <fieldset className="grid gap-2">
      <legend className="font-medium">Payment method</legend>
      <label><input type="radio" name="paymentMethod" value="cash" defaultChecked /> Cash on delivery</label>
    </fieldset>
    <h3 className="font-medium">Shipping address</h3>
    {([["details", "Street address"], ["phone", "Phone"], ["city", "City"], ["postalCode", "Postal code (optional)"]] as const).map(([name, label]) =>
      <label key={name} className="grid gap-1">{label}
        <input name={name} type={name === "phone" ? "tel" : "text"} required={name !== "postalCode"} className="rounded border p-2" />
      </label>
    )}
    {error && <p role="alert">{error}</p>}
    <button disabled={busy || !cartId} className="rounded bg-black p-2 text-white disabled:opacity-50">
      {busy ? "Placing order…" : "Place cash order"}
    </button>
  </form>;
}
