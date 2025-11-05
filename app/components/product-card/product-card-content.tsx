import Image from "next/image";
import { Product } from "../../types/products";

interface ProductCardContentProps {
  product: Product;
  actions?: React.ReactNode;
}

export const ProductCardContent = ({
  product,
  actions,
}: ProductCardContentProps) => {
  return (
    <>
      {product.badge && (
        <div className="z-1 text-xs uppercase bg-[#f1f1f2] text-[#949491] px-2 py-1 absolute top-0 right-0">
          {product.badge}
        </div>
      )}

      <div className="relative w-full aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover object-center"
        />
      </div>

      <div className="flex flex-col gap-2 mt-2 w-full items-center">
        {actions}
        <div className="flex flex-col w-full">
          <h3 className="text-xs text-[#949491] uppercase truncate">
            {product.name}
          </h3>
          <p className="text-xs">${product.price}</p>
        </div>
      </div>
    </>
  );
};
