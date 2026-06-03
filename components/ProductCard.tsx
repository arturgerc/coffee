import type { Product } from "@/data/products";
import { ProductVisual } from "./ProductVisual";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article
      className="brand-card group flex h-full flex-col overflow-hidden bg-[#1a0f0b] transition duration-500 hover:-translate-y-2 hover:border-[#d8b56a]/60 hover:bg-[#21130e]"
    >
      <ProductVisual product={product} className="m-3" />

      <div className="flex flex-1 flex-col p-5 pt-3">
        <div className="mb-4 flex items-center justify-between gap-4">
          <span className="rounded-full border border-[#f6ecd9]/10 bg-[#f6ecd9]/5 px-3 py-1 text-[0.68rem] font-black uppercase tracking-[0.18em] text-[#d8b56a]">
            {product.category}
          </span>
          <span className="text-sm font-black text-[#f6ecd9]">
            {product.price}
          </span>
        </div>
        <h3 className="text-2xl font-black leading-tight text-[#f6ecd9]">
          {product.name}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-[#d8c6a5]/75">
          {product.description}
        </p>
        <div className="mt-6 flex items-center justify-between border-t border-[#f6ecd9]/10 pt-4">
          <span className="text-xs font-black uppercase tracking-[0.2em] text-[#f6ecd9]/50">
            Brew Society
          </span>
          <span className="grid size-9 place-items-center rounded-full bg-[#f6ecd9] text-lg font-black text-[#120c09] transition duration-300 group-hover:bg-[#d8b56a]">
            +
          </span>
        </div>
      </div>
    </article>
  );
}
