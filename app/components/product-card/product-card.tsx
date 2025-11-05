"use client";
import { Product } from "@/app/types/products";
import { Cross1Icon, PlusIcon } from "@radix-ui/react-icons";
import { ProductCardContent } from "./product-card-content";
import { useWishlist } from "../../providers/wishlist-provider";
import { ProductCardCTA } from "./product-card-CTA";
import { VARIANT_TYPES } from "./product-card-CTA";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();

  const isProductInWishlist = wishlist.some((p) => p.id === product.id);
  const actionVariant = isProductInWishlist
    ? VARIANT_TYPES.DELETE
    : VARIANT_TYPES.ADD;
  const actionLabel = isProductInWishlist
    ? "Remove from Wishlist"
    : "Add to Wishlist";
  const actionIcon = isProductInWishlist ? (
    <Cross1Icon className="w-3 h-3 text-red-500" />
  ) : (
    <PlusIcon className="w-3 h-3 " />
  );

  const handleProductAction = () => {
    if (isProductInWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="border-r border-b border-[#aeaeaa] p-4 relative bg-[#f8f8f8] flex flex-col justify-between items-center">
      <ProductCardContent
        product={product}
        actions={
          <ProductCardCTA
            onClick={handleProductAction}
            label={actionLabel}
            icon={actionIcon}
            variant={actionVariant}
          />
        }
      />
    </div>
  );
};
