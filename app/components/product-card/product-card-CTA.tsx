import Link from "next/link";
import { cn } from "../../lib/utils";

export const VARIANT_TYPES = {
  DELETE: "DELETE",
  ADD: "ADD",
  BUY_NOW: "BUY_NOW",
} as const;

export const PRODUCT_CARD_ACTION_TYPES = {
  BUTTON: "button",
  LINK: "link",
} as const;

type ActionVariant = (typeof VARIANT_TYPES)[keyof typeof VARIANT_TYPES];

interface ProductCardActionButtonProps {
  label: string;
  icon?: React.ReactNode;
  variant?: ActionVariant;
  type?: "button" | "link";
  onClick?: () => void;
  href?: string;
}

export const ProductCardCTA = ({
  label,
  icon,
  variant = VARIANT_TYPES.ADD,
  type = PRODUCT_CARD_ACTION_TYPES.BUTTON,
  onClick,
  href,
}: ProductCardActionButtonProps) => {
  const baseStyles =
    "flex items-center justify-center px-2 lg:px-2 py-2 lg:py-1 uppercase text-xs max-w-fit hover:cursor-pointer";
  const variantStyles = {
    DELETE: "bg-red-100 text-red-500",
    ADD: "bg-[#f1f1f2] text-[#949491]",
    BUY_NOW: "bg-green-100 text-green-500",
  };

  if (type === PRODUCT_CARD_ACTION_TYPES.LINK && href) {
    return (
      <Link
        href={href}
        target="_blank"
        className={cn(baseStyles, variantStyles[variant], icon && "gap-1")}
      >
        <span className="hidden lg:block">{label}</span>
        {icon}
      </Link>
    );
  }
  if (type === PRODUCT_CARD_ACTION_TYPES.BUTTON) {
    return (
      <button
        onClick={onClick}
        className={cn(baseStyles, variantStyles[variant], icon && "gap-1")}
      >
        <span className="hidden lg:block">{label}</span>
        {icon}
      </button>
    );
  }
};
