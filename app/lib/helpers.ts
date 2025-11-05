import { Product } from "../types/products";

const WISHLIST_LOCAL_STORAGE_KEY = "wishlist";

/**
 * Loads the wishlist from localStorage.
 * @returns The wishlist.
 */
export const loadWishlist = (): Product[] => {
  // checking if the window is defined to avoid hydration errors
  if (typeof window === "undefined") return [];
  try {
    const saved = localStorage.getItem("wishlist");
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.error("Wishlist parsing error:", err);
    return [];
  }
};

export const saveWishlist = (wishlist: Product[]) => {
  try {
    const wishlistData = JSON.stringify(wishlist);
    const savedWishlist = localStorage.getItem(WISHLIST_LOCAL_STORAGE_KEY);
    if (wishlistData !== savedWishlist) {
      localStorage.setItem(WISHLIST_LOCAL_STORAGE_KEY, wishlistData);
    }
  } catch (err) {
    console.error("Failed to save wishlist:", err);
  }
};

export const addItem = (wishlist: Product[], item: Product): Product[] =>
  wishlist.some((p) => p.id === item.id) ? wishlist : [...wishlist, item];

export const removeItem = (wishlist: Product[], id: number): Product[] =>
  wishlist.filter((p) => p.id !== id);
