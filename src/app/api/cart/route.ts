import { commerceRequest } from "@/lib/commerce-server";

export async function GET() {
  const response = await commerceRequest("/cart");
  if (!response.ok) return response;
  const result = await response.json();
  const cart = result.cart ?? result.data ?? (Array.isArray(result.cartItems) ? result : null);
  if (!cart) return Response.json({ cart: null });
  if (!Array.isArray(cart.cartItems)) {
    return Response.json({ message: "Unexpected cart response from the store." }, { status: 502 });
  }

  const cartItems = await Promise.all(cart.cartItems.map(async (item: { product: string | { _id?: string; title?: string }; [key: string]: unknown }) => {
    const productId = typeof item.product === "string" ? item.product : item.product?._id;
    if (typeof item.product === "object" && item.product?.title) return item;
    if (!productId) return item;
    const productResponse = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${encodeURIComponent(productId)}`, { cache: "no-store" }).catch(() => null);
    if (!productResponse?.ok) return { ...item, product: { _id: productId, id: productId, title: "Product", imageCover: "" } };
    const productData = await productResponse.json();
    return { ...item, product: productData.data };
  }
));
  return Response.json({ cart: { ...cart, cartItems } });
}

export async function DELETE() { return commerceRequest("/cart", { method: "DELETE" }); }
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (typeof body?.productId !== "string") return Response.json({ message: "Product ID is required." }, { status: 400 });
  return commerceRequest("/cart", { method: "POST", body: JSON.stringify({ productId: body.productId }) });
}
