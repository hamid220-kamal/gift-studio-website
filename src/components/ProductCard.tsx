import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import type { ProductItem } from "@/data/products";

interface ProductCardProps {
  product: ProductItem;
  categoryName: string;
  onEnquire: (productName: string, categoryName: string) => void;
}

export function ProductCard({
  product,
  categoryName,
  onEnquire,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-[24px] border border-white/85 bg-[#FFF9FA]/95 shadow-[0_14px_34px_-14px_rgba(101,17,38,0.14)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-14px_rgba(101,17,38,0.22)]">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-blush-100">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <span className="absolute top-3 left-3 rounded-full border border-white/70 bg-[#FFF6F8]/88 px-3 py-1 text-[11px] font-medium tracking-wide text-burgundy-800 backdrop-blur-sm">
          {categoryName}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h4 className="font-serif text-[18px] font-semibold leading-snug text-burgundy-800">
            {product.name}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-ink/85">
            {product.description}
          </p>

          {product.customizableOptions.length > 0 && (
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {product.customizableOptions.map((option) => (
                <span
                  key={option}
                  className="inline-flex items-center gap-1 rounded-full bg-blush-100/90 px-2.5 py-1 text-[11.5px] font-medium text-ink-muted"
                >
                  <Sparkles className="h-3 w-3 text-burgundy-800/75" aria-hidden="true" />
                  {option}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-5 border-t border-burgundy-800/10 pt-4">
          <button
            type="button"
            onClick={() => onEnquire(product.name, categoryName)}
            className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-full bg-burgundy-800 px-4 py-2.5 text-sm font-medium text-white shadow-[0_8px_20px_-8px_rgba(101,17,38,0.45)] transition-all duration-300 hover:bg-burgundy-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-800/50"
          >
            <span>Enquire for Custom Order</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5"
              strokeWidth={1.9}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
}
