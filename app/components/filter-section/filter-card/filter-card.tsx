import Image from "next/image";
import { cn } from "../../../lib/utils";

interface FilterProps {
  id: string;
  label: string;
  category: string | null;
}

interface FilterCardProps {
  filter: FilterProps;
  isSelected: boolean;
  onClick: () => void;
}

export const FilterCard = ({
  filter,
  isSelected,
  onClick,
}: FilterCardProps) => {
  return (
    <button
      onClick={onClick}
      className={`relative w-[159px] h-[159px] overflow-hidden transition-all cursor-pointer`}
    >
      <Image
        src={`/images/filter/filter-${filter.id}.webp`}
        alt={`${filter.label} image`}
        width={159}
        height={159}
        className="object-cover object-top"
      />
      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 via-20% to-transparent to-40% pointer-events-none"></div>
      <p
        className={cn(
          "absolute bottom-0 left-0 right-0 text-[0.688rem] font-bold text-white uppercase p-1 pl-3 pt-2 z-10",
          isSelected && "underline"
        )}
      >
        {filter.label}
      </p>
    </button>
  );
};
