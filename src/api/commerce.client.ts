export async function storeRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`/api/${path}`, {
    ...init, cache: "no-store", headers: { "Content-Type": "application/json", ...init.headers },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Something went wrong. Please try again.");
  return data as T;
}
export function addToCart(productId: string) {
  return storeRequest<{ cartId?: string | null }>("cart", { method: "POST", body: JSON.stringify({ productId }) });
}
