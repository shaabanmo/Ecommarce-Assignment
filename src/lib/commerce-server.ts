import "server-only";
import { auth } from "@/auth";

export async function commerceRequest(path: string, init: RequestInit = {}, version: "v1" | "v2" = "v1") {
  const session = await auth();
  if (!session?.accessToken) return Response.json({ message: "Please log in to continue." }, { status: 401 });
  try {
    const response = await fetch(`https://ecommerce.routemisr.com/api/${version}${path}`, {
      ...init,
      cache: "no-store",
      headers: { "Content-Type": "application/json", token: session.accessToken, ...init.headers },
    });
    const data = await response.json().catch(() => ({ message: "Unexpected response from the store." }));
    return Response.json(data, { status: response.status });
  } catch {
    return Response.json({ message: "The store is unavailable. Please try again." }, { status: 502 });
  }
}
