"use client";
import { NavigationBar } from "./components/navigation-bar";
import { PageHeader } from "./components/page-header";
import { Banner } from "./components/banner";
import { Products } from "./components/products";
import { FilterSection } from "./components/filter-section/filter-section";
import { useState } from "react";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  return (
    <div className="flex flex-col">
      <Banner />
      <div className="flex flex-col pt-4 md:px-8 px-4">
        <NavigationBar />
        <PageHeader
          title="Begin Wishful Linking"
          subtitle="Wish it. Share it. Celebrate together."
        />
        <FilterSection
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </div>
      <Products category={selectedCategory} />
    </div>
  );
}
