import { featuredProducts } from "@/data/products";
import { Button } from "./Button";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "./SectionHeading";

export function FeaturedProducts() {
  return (
    <section
      id="coffee"
      className="section-shell bg-[#f6ecd9] text-[#160d09]"
    >
      <div className="section-container">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            label="FEATURED PRODUCTS"
            title="Desk-ready coffee and quiet flex pieces."
            description="Four essentials from the Brew Society counter, balanced between roastery discipline and city uniform energy."
            tone="light"
          />
          <Button
            href="/shop"
            variant="secondary"
            className="w-fit"
          >
            View all products
          </Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
