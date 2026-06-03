"use client";

import { useMemo, useState } from "react";
import { categories, type CategoryFilter, products } from "@/data/products";
import { cn } from "@/lib/cn";
import { Button } from "./Button";
import { ProductCard } from "./ProductCard";
import { SectionLabel } from "./SectionLabel";

export function ShopGrid() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("All");

  const visibleProducts = useMemo(() => {
    if (selectedCategory === "All") {
      return products;
    }

    return products.filter((product) => product.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section className="section-shell bg-[#f6ecd9] text-[#160d09]">
      <div className="section-container">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <SectionLabel tone="light">BREW SOCIETY SHOP</SectionLabel>
            <h2 className="mt-3 text-3xl font-black tracking-normal sm:text-5xl">
              The Brew Society edit
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isActive = selectedCategory === category;

              return (
                <Button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  variant={isActive ? "secondary" : "ghost"}
                  ariaPressed={isActive}
                  className={cn(
                    "h-11 px-5",
                    isActive
                      ? "hover:-translate-y-0.5"
                      : "border-[#160d09]/20 bg-transparent text-[#160d09] hover:-translate-y-0.5 hover:border-[#5b3829] hover:bg-[#ead7b8]",
                  )}
                >
                  {category}
                </Button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
