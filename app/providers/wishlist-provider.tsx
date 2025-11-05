"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Product } from "@/app/types/products";
import { TOAST_CONFIG } from "../components/configurations";
import toast from "react-hot-toast";
import { ToastContent } from "../components/toast-content";
import {
  addItem,
  loadWishlist,
  removeItem,
  saveWishlist,
} from "../lib/helpers";

type WishlistContextValue = {
  wishlist: Product[];
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: number) => void;
  clearWishlist: () => void;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);

export const WishlistProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [wishlist, setWishlist] = useState<Product[]>(loadWishlist);

  useEffect(() => {
    saveWishlist(wishlist);
  }, [wishlist]);

  // using useCallback for wishlist functions to prevent unnecessary re-renders:
  const addToWishlist = useCallback((product: Product) => {
    setWishlist((prev) => addItem(prev, product));
    // adding a toast to inform the user that the product has been added to the wishlist
    toast(
      (t) => <ToastContent toastInstance={t} productName={product.name} />,
      TOAST_CONFIG
    );
  }, []);

  const removeFromWishlist = useCallback((productId: number) => {
    setWishlist((prev) => removeItem(prev, productId));
    // adding a toast to inform the user that the product has been removed from the wishlist
    toast(`Product removed from wishlist!`, TOAST_CONFIG);
  }, []);

  const clearWishlist = useCallback(() => {
    setWishlist([]);
    toast("Wishlist cleared!", TOAST_CONFIG);
  }, []);

  const value = useMemo(
    () => ({ wishlist, addToWishlist, removeFromWishlist, clearWishlist }),
    [wishlist, addToWishlist, removeFromWishlist, clearWishlist]
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx)
    throw new Error("useWishlist must be used within a WishlistProvider");
  return ctx;
};
