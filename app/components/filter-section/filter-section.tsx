import { MixerHorizontalIcon } from "@radix-ui/react-icons";
import { FilterCardCarousel } from "./filter-card/filter-card-carousel";

interface FilterSectionProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

export const FilterSection = ({
  selectedCategory,
  onCategoryChange,
}: FilterSectionProps) => {
  return (
    <div>
      <FilterCardCarousel
        selectedCategory={selectedCategory}
        onCategoryChange={onCategoryChange}
      />
      <div className="flex items-center md:gap-4 gap-3 py-2">
        <button className="flex items-center gap-1 uppercase text-[0.688rem]">
          <MixerHorizontalIcon />
          <span className="hidden md:block">All Filters</span>
        </button>
        <button className="uppercase text-[0.688rem]">Category</button>
        <button className="uppercase text-[0.688rem]">Material</button>
        <button className="uppercase text-[0.688rem]">Stone</button>
      </div>
    </div>
  );
};
