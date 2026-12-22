import { commerceRequest } from "@/lib/commerce-server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const cartId = body?.cartId;
  const address = body?.shippingAddress;
  if (body?.paymentMethod !== "cash" || typeof cartId !== "string" ||
      !/^[a-f\d]{24}$/i.test(cartId) ||
      !address || ![address.details, address.phone, address.city].every(
        value => typeof value === "string" && value.trim().length > 0
      )) {
    return Response.json({ message: "A cart and shipping address are required for cash checkout." }, { status: 400 });
  }
  return commerceRequest(`/orders/${encodeURIComponent(cartId)}`, {
    method: "POST",
    body: JSON.stringify({
      shippingAddress: {
        details: address.details.trim(),
        phone: address.phone.trim(),
        city: address.city.trim(),
        ...(typeof address.postalCode === "string" && address.postalCode.trim()
          ? { postalCode: address.postalCode.trim() } : {}),
      },
    }),
  }, "v2");
}
