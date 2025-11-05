import { Product } from "@/app/types/products";
import { supabase } from "../../lib/supabase-client";
import { ShareButton } from "@/app/components/share-button";
import { ProductCardContent } from "@/app/components/product-card/product-card-content";
import { ExternalLinkIcon } from "@radix-ui/react-icons";
import { SecondaryLink } from "@/app/components/ui/secondary-link";
import {
  PRODUCT_CARD_ACTION_TYPES,
  ProductCardCTA,
  VARIANT_TYPES,
} from "@/app/components/product-card/product-card-CTA";
import { StatusText } from "@/app/components/ui/status-text";
import { BasePage } from "@/app/components/base-page";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wishful Linking | Wishlist",
  description: "A wishlist shared with you by a friend or family member.",
};

/**
 * This page is the public shareable wishlist.
 * @param params - The parameters passed to the page.
 */
export default async function WishlistPublicPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;

  const { data, error } = await supabase
    .from("wishlists")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (error || !data) {
    return (
      <BasePage>
        <StatusText text="Wishlist not found 👻" />
      </BasePage>
    );
  }

  const { items } = data;

  return (
    <BasePage>
      <div className="px-4 md:px-20 md:mt-8">
        <h1 className="md:text-5xl text-2xl uppercase font-semibold tracking-wider pb-2">
          Wishlist
        </h1>
        <div className="pb-6 gap-2 flex">
          <SecondaryLink href="/">Make Your Own</SecondaryLink>
          <ShareButton />
        </div>
        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 pt-6 p-3 lg:p-6 border-t border-black">
          {items.map((product: Product) => (
            <div
              key={product.id}
              className="p-4 relative bg-[#f8f8f8] flex flex-col justify-between items-center"
            >
              <ProductCardContent
                product={product}
                actions={
                  <ProductCardCTA
                    type={PRODUCT_CARD_ACTION_TYPES.LINK}
                    href={
                      product.url ||
                      "https://mejuri.com/world/en/collections/shop-all"
                    }
                    label="Buy Now"
                    icon={<ExternalLinkIcon />}
                    variant={VARIANT_TYPES.BUY_NOW}
                  />
                }
              />
            </div>
          ))}
        </main>
      </div>
    </BasePage>
  );
}
