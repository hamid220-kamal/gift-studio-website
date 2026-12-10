import Image from "next/image";
import {
  ArrowRight,
  Cake,
  Flower2,
  Gem,
  Gift,
  HeartHandshake,
  Sparkles,
  Star,
  UserRound,
} from "lucide-react";
import type { CategoryIconKey, ProductCategory } from "@/data/products";

const CATEGORY_ICON_MAP: Record<CategoryIconKey, typeof Gift> = {
  gift: Gift,
  flower: Flower2,
  gem: Gem,
  cake: Cake,
  rings: HeartHandshake,
  wedding: Sparkles,
  user: UserRound,
  star: Star,
};

interface ProductCategoryCardProps {
  category: ProductCategory;
  isSelected: boolean;
  onSelect: (categoryId: string) => void;
}

export function ProductCategoryCard({
  category,
  isSelected,
  onSelect,
}: ProductCategoryCardProps) {
  const Icon = CATEGORY_ICON_MAP[category.icon];

  return (
    <button
      type="button"
      onClick={() => onSelect(category.id)}
      aria-pressed={isSelected}
      className={`group flex w-full flex-col overflow-hidden rounded-[22px] border text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-800/60 ${
        isSelected
          ? "border-burgundy-800/60 bg-[#FFF9FA] shadow-[0_20px_44px_-14px_rgba(101,17,38,0.28)] ring-2 ring-burgundy-800/45 -translate-y-1"
          : "border-white/85 bg-[#FFF7F9] shadow-[0_14px_34px_-14px_rgba(101,17,38,0.16)] hover:-translate-y-1 hover:shadow-[0_22px_44px_-14px_rgba(101,17,38,0.24)]"
      }`}
    >
      {/* Category Photo */}
      <div className="relative aspect-[1.46/1] w-full overflow-hidden bg-blush-100">
        <Image
          src={category.coverImage}
          alt={category.imageAlt}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045]"
        />
      </div>

      {/* Category Label Bar */}
      <div className="flex w-full items-center justify-between gap-2.5 px-3.5 py-3 sm:px-4 sm:py-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#FCEAF0] text-burgundy-800 transition-colors duration-300 group-hover:bg-[#F9DCE5]">
            <Icon className="h-[17px] w-[17px]" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <span className="truncate font-serif text-[15px] font-medium text-ink sm:text-[16px]">
            {category.name}
          </span>
        </div>

        <span
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
            isSelected
              ? "bg-burgundy-900 text-white"
              : "bg-burgundy-800 text-white group-hover:bg-burgundy-900"
          }`}
        >
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
            strokeWidth={2}
            aria-hidden="true"
          />
        </span>
      </div>
    </button>
  );
}
