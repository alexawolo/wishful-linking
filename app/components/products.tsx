"use client";
import { ProductCard } from "./product-card/product-card";
import { StatusText } from "./ui/status-text";
import { useGetProducts } from "../hooks/use-get-products/use-get-products";

interface ProductsProps {
  category?: string | null;
}

export function Products({ category }: ProductsProps) {
  const { loading, getFilteredProducts } = useGetProducts();

  if (loading) {
    return <StatusText text="Loading products ✨" />;
  }

  const filteredProducts = getFilteredProducts(category ?? null);

  if (!filteredProducts || filteredProducts.length === 0) {
    return <StatusText text="Coming soon ✨" />;
  }

  return (
    <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 w-full border-l border-t border-[#aeaeaa]">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </main>
  );
}
