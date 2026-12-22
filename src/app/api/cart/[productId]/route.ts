import { commerceRequest } from "@/lib/commerce-server";

type Context = { params: Promise<{ productId: string }> };
export async function PUT(request: Request, { params }: Context) {
  const { productId } = await params;
  const body = await request.json().catch(() => null);
  if (!Number.isInteger(body?.count) || body.count < 1) return Response.json({ message: "Quantity must be at least 1." }, { status: 400 });
  return commerceRequest(`/cart/${encodeURIComponent(productId)}`, { method: "PUT", body: JSON.stringify({ count: body.count }) }, "v2");
}
export async function DELETE(_request: Request, { params }: Context) {
  const { productId } = await params;
  return commerceRequest(`/cart/${encodeURIComponent(productId)}`, { method: "DELETE" }, "v2");
}
