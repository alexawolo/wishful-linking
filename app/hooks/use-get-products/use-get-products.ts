"use client";
import { useState, useEffect, useCallback } from "react";
import { Product } from "@/app/types/products";
import { supabase } from "@/app/lib/supabase-client";

export const useGetProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase.from("products").select("*");
      if (error) throw error;
      if (data) {
        // using JSON.stringify to compare the products and avoid unnecessary re-renders
        setProducts((prev) =>
          JSON.stringify(prev) !== JSON.stringify(data) ? data : prev
        );
      }
    } catch (error) {
      // throwing a console.error but in production worthy app could be a sentry error
      console.error(error);
      alert("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const getFilteredProducts = useCallback(
    (category: string | null) => {
      if (!category) return products;
      return products.filter((product) => product.category === category);
    },
    [products]
  );

  return {
    products,
    loading,
    getFilteredProducts,
  };
};
