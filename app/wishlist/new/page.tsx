"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { supabase } from "../../lib/supabase-client";
import { ProductCardContent } from "@/app/components/product-card/product-card-content";
import { SecondaryButton } from "@/app/components/ui/secondary-button";
import { SecondaryLink } from "@/app/components/ui/secondary-link";
import { useWishlist } from "@/app/providers/wishlist-provider";
import {
  ProductCardCTA,
  VARIANT_TYPES,
} from "@/app/components/product-card/product-card-CTA";
import { Cross1Icon } from "@radix-ui/react-icons";
import { BasePage } from "@/app/components/base-page";
import { nanoid } from "nanoid";
import { TOAST_CONFIG } from "@/app/components/configurations";

/**
 * This page is used to display pending wishlist.
 */
export default function WishlistNewPage() {
  const { wishlist, removeFromWishlist, clearWishlist } = useWishlist();
  const router = useRouter();

  const handleSave = async () => {
    // defensively adding a check to prevent empty wishlists from being saved - but should never happen
    if (wishlist.length === 0) {
      toast("Add items before saving your wishlist.", TOAST_CONFIG);
      return;
    }

    // generating a unique id for the wishlist slug
    const id = nanoid(10);

    const { error } = await supabase
      .from("wishlists")
      .insert([{ id, items: wishlist }]);

    if (error) {
      console.error(error);
      toast("Failed to save wishlist. Please try again.", TOAST_CONFIG);
      return;
    }

    toast("Wishlist saved!", TOAST_CONFIG);
    router.push(`/wishlist/${id}`);
  };

  return (
    <BasePage>
      <div className="px-4 md:px-20 md:mt-8">
        <h1 className="md:text-5xl text-2xl uppercase font-semibold tracking-wider pb-2">
          Wishlist
        </h1>
        <div className="pb-6 gap-2 flex">
          <SecondaryLink href="/">Add products</SecondaryLink>
          {wishlist.length !== 0 && (
            <SecondaryButton onClick={clearWishlist}>Clear All</SecondaryButton>
          )}
        </div>
        <main className="border-t border-black lg:p-6 pt-6 p-3">
          {wishlist.length === 0 ? (
            <p className="text-center text-sm uppercase text-gray-400">
              No products added yet. Go add something! ✨
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {wishlist.map((product) => (
                <div
                  key={product.id}
                  className="p-3 flex flex-col items-center bg-[#f8f8f8] relative"
                >
                  <ProductCardContent
                    product={product}
                    actions={
                      <ProductCardCTA
                        onClick={() => removeFromWishlist(product.id)}
                        label="Remove"
                        variant={VARIANT_TYPES.DELETE}
                        icon={<Cross1Icon className="w-3 h-3 text-red-500" />}
                      />
                    }
                  />
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
      {wishlist.length !== 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 md:px-20 flex justify-end shadow-lg">
          <button
            onClick={handleSave}
            className="w-full md:w-auto flex items-center justify-center gap-1 bg-black text-white px-4 py-3 uppercase text-xs font-semibold"
          >
            Save as new wishlist & Share
          </button>
        </div>
      )}
    </BasePage>
  );
}
