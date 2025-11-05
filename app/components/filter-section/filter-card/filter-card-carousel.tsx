"use client";
import { ChevronLeftIcon, ChevronRightIcon } from "@radix-ui/react-icons";
import { FilterCard } from "./filter-card";
import { CarouselNavigationButton } from "./carousel-navigation-button";
import { useCarouselScroll } from "@/app/hooks/use-carousel-scroll/use-carousel-scroll";

interface FilterCardCarouselProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

interface Filter {
  id: string;
  label: string;
  category: string | null;
}

export const FilterCardCarousel = ({
  selectedCategory,
  onCategoryChange,
}: FilterCardCarouselProps) => {
  const filters: Filter[] = [
    { id: "shop-all", label: "Shop All", category: null },
    { id: "earrings", label: "Earrings", category: "Earrings" },
    { id: "rings", label: "Rings", category: "Rings" },
    { id: "bracelets", label: "Bracelets", category: "Bracelets" },
    { id: "necklaces", label: "Necklaces", category: "Necklaces" },
    {
      id: "charms-pendants",
      label: "Charms + Pendants",
      category: "Charms + Pendants",
    },
    {
      id: "tennis-jewelry",
      label: "Tennis Jewelry",
      category: "Tennis Jewelry",
    },
  ];

  const { scrollRef, canScroll, handleScroll } = useCarouselScroll();

  return (
    <div className="relative w-full flex items-center">
      <CarouselNavigationButton
        position="left"
        isVisible={canScroll.left}
        onClickScrollByAmount={() => handleScroll(-200)}
      >
        <ChevronLeftIcon className="w-5 h-5 text-[#949491]" />
      </CarouselNavigationButton>

      <div
        ref={scrollRef}
        className="flex w-full gap-2 overflow-x-auto scroll-smooth no-scrollbar"
      >
        {filters.map((filter) => (
          <div key={filter.id} className="shrink-0">
            <FilterCard
              filter={filter}
              isSelected={selectedCategory === filter.category}
              onClick={() => onCategoryChange(filter.category ?? null)}
            />
          </div>
        ))}
      </div>

      <CarouselNavigationButton
        position="right"
        isVisible={canScroll.right}
        onClickScrollByAmount={() => handleScroll(200)}
      >
        <ChevronRightIcon className="w-5 h-5 text-[#949491]" />
      </CarouselNavigationButton>
    </div>
  );
};
