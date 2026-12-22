import { getAllProduct } from "@/api/product.api";

export async function GET() {
  try { return Response.json(await getAllProduct()); }
  catch { return Response.json({ message: "Could not load products." }, { status: 502 }); }
}
