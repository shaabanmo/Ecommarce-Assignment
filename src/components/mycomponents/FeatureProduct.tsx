import ProductCard from "./ProductCard";
import { getAllProduct } from "@/api/product.api";

export default async function FeatureProduct() {
  const response = await getAllProduct();
  return <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {response.data.map((product, index) => <ProductCard key={product.id} product={product} eager={index === 0} />)}
  </div>;
}
