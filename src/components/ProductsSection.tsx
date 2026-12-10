"use client";

import { useRef, useState } from "react";
import { ArrowRight, MessageCircle, X } from "lucide-react";
import { HeartFlourish } from "@/components/HeartFlourish";
import { ProductCard } from "@/components/ProductCard";
import { ProductCategoryCard } from "@/components/ProductCategoryCard";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  PRODUCTS_SECTION_CONTENT,
} from "@/data/products";

interface ProductsSectionProps {
  onEnquire: (topic: string, note?: string) => void;
}

export function ProductsSection({ onEnquire }: ProductsSectionProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [showAllProducts, setShowAllProducts] = useState<boolean>(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  const isCatalogOpen = showAllProducts || activeCategoryId !== null;

  const selectedCategory = activeCategoryId
    ? PRODUCT_CATEGORIES.find((cat) => cat.id === activeCategoryId) ?? null
    : null;

  const visibleProducts = showAllProducts
    ? PRODUCTS
    : activeCategoryId
      ? PRODUCTS.filter((item) => item.categoryId === activeCategoryId)
      : [];

  const categoryNameById = Object.fromEntries(
    PRODUCT_CATEGORIES.map((cat) => [cat.id, cat.name])
  );

  const scrollToCatalog = () => {
    window.requestAnimationFrame(() => {
      panelRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  };

  const handleCategorySelect = (categoryId: string) => {
    if (activeCategoryId === categoryId && !showAllProducts) {
      setActiveCategoryId(null);
      return;
    }
    setShowAllProducts(false);
    setActiveCategoryId(categoryId);
    scrollToCatalog();
  };

  const handleExploreAll = () => {
    if (showAllProducts) {
      setShowAllProducts(false);
      setActiveCategoryId(null);
      return;
    }
    setActiveCategoryId(null);
    setShowAllProducts(true);
    scrollToCatalog();
  };

  const handleCloseCatalog = () => {
    setShowAllProducts(false);
    setActiveCategoryId(null);
  };

  return (
    <section
      id="products"
      className="relative scroll-mt-6 overflow-hidden bg-gradient-to-b from-[#FCEAEF] via-[#F7D7E1] to-[#FCEEF2] px-4 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      {/* Ambient blush lighting & subtle decorative studio accents */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,248,250,0.85)_0%,rgba(255,248,250,0)_72%)]" />
        <div className="absolute bottom-0 right-0 h-[360px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,244,247,0.7)_0%,rgba(255,244,247,0)_70%)]" />
        {/* Delicate floating sparkle & heart accents */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="absolute top-24 left-[11%] hidden h-5 w-5 text-burgundy-800/55 lg:block"
        >
          <path
            d="M12 21s-6.5-4.35-8.5-8.4C1.9 9.35 3.6 5.5 7.2 5.5c2 0 3.7 1.15 4.8 2.85C13.1 6.65 14.8 5.5 16.8 5.5c3.6 0 5.3 3.85 3.7 7.1C18.5 16.65 12 21 12 21Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="absolute top-16 left-[17%] hidden h-5 w-5 text-[#D8A48F]/60 lg:block"
        >
          <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="absolute top-14 right-[10%] hidden h-5 w-5 text-[#D8A48F]/60 lg:block"
        >
          <path d="M12 2l1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2z" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px]">
        {/* Section Header */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <span
              aria-hidden="true"
              className="h-px w-12 bg-burgundy-800/35 sm:w-24"
            />
            <span className="text-[11px] font-semibold tracking-[0.26em] text-burgundy-800 uppercase sm:text-[12.5px]">
              {PRODUCTS_SECTION_CONTENT.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="h-px w-12 bg-burgundy-800/35 sm:w-24"
            />
          </div>

          <div className="relative mt-3 inline-flex flex-wrap items-center justify-center gap-2">
            <h2 className="font-serif text-[2rem] font-bold leading-[1.12] tracking-[-0.02em] text-burgundy-800 sm:text-[2.75rem] lg:text-[3.2rem]">
              {PRODUCTS_SECTION_CONTENT.heading}
            </h2>
            <HeartFlourish className="hidden h-9 w-24 shrink-0 -mt-2 text-burgundy-800/75 xl:block" />
          </div>

          <p className="mx-auto mt-3 max-w-2xl text-[14.5px] leading-relaxed text-ink/90 sm:text-[16.5px]">
            {PRODUCTS_SECTION_CONTENT.subtitle}
          </p>
        </div>

        {/* 4x2 Category Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-6">
          {PRODUCT_CATEGORIES.map((category) => (
            <ProductCategoryCard
              key={category.id}
              category={category}
              isSelected={activeCategoryId === category.id}
              onSelect={handleCategorySelect}
            />
          ))}
        </div>

        {/* Bottom Explore All Products CTA */}
        <div className="mt-10 flex items-center justify-center gap-4 sm:mt-12 sm:gap-6">
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 max-w-[140px] bg-burgundy-800/25 sm:block"
          />
          <button
            type="button"
            onClick={handleExploreAll}
            className="group inline-flex items-center gap-2.5 rounded-full bg-burgundy-800 px-7 py-3.5 text-[15px] font-medium text-white shadow-[0_14px_30px_-10px_rgba(101,17,38,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-burgundy-900 hover:shadow-[0_18px_34px_-10px_rgba(101,17,38,0.62)] focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-800/50"
          >
            <span>
              {showAllProducts
                ? PRODUCTS_SECTION_CONTENT.closeCatalogLabel
                : PRODUCTS_SECTION_CONTENT.exploreAllLabel}
            </span>
            <ArrowRight
              className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                showAllProducts
                  ? "rotate-90"
                  : "group-hover:translate-x-1"
              }`}
              strokeWidth={2}
              aria-hidden="true"
            />
          </button>
          <span
            aria-hidden="true"
            className="hidden h-px flex-1 max-w-[140px] bg-burgundy-800/25 sm:block"
          />
        </div>

        {/* Expandable Category & Product Showcase Panel */}
        {isCatalogOpen && (
          <div
            ref={panelRef}
            className="animate-fade-up mt-12 rounded-[32px] border border-white/80 bg-[#FFF6F8]/88 p-6 shadow-[0_24px_60px_-22px_rgba(101,17,38,0.2)] backdrop-blur-md sm:p-8 lg:p-10"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-burgundy-800/12 pb-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-burgundy-800/80 uppercase">
                  {showAllProducts ? "All Categories" : "Selected Category"}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-burgundy-800 sm:text-3xl">
                  {showAllProducts
                    ? "Complete Gift Collection"
                    : selectedCategory?.name}
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm text-ink/85 sm:text-base">
                  {showAllProducts
                    ? PRODUCTS_SECTION_CONTENT.subtitle
                    : selectedCategory?.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseCatalog}
                aria-label="Close product list"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center self-end rounded-full border border-burgundy-800/15 bg-white/85 text-burgundy-800 transition-colors hover:bg-white sm:self-center"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Category Quick Filter Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowAllProducts(true);
                  setActiveCategoryId(null);
                }}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                  showAllProducts
                    ? "bg-burgundy-800 text-white"
                    : "border border-burgundy-800/15 bg-white/80 text-ink hover:border-burgundy-800/35"
                }`}
              >
                All Products
              </button>
              {PRODUCT_CATEGORIES.map((category) => {
                const active = !showAllProducts && activeCategoryId === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => {
                      setShowAllProducts(false);
                      setActiveCategoryId(category.id);
                    }}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                      active
                        ? "bg-burgundy-800 text-white"
                        : "border border-burgundy-800/15 bg-white/80 text-ink hover:border-burgundy-800/35"
                    }`}
                  >
                    {category.name}
                  </button>
                );
              })}
            </div>

            {/* Related Product Cards */}
            <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  categoryName={categoryNameById[product.categoryId] ?? "Gift Studio"}
                  onEnquire={(productName, categoryName) =>
                    onEnquire(
                      `${categoryName} — ${productName}`,
                      `Interested in customising ${productName}.`
                    )
                  }
                />
              ))}
            </div>

            {/* Custom Order WhatsApp Enquiry Banner */}
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-burgundy-800/12 bg-gradient-to-r from-[#FCEEF2] to-[#FFF9FA] p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <p className="font-serif text-lg font-semibold text-burgundy-800">
                  Looking for a custom hamper or bespoke arrangement?
                </p>
                <p className="mt-1 text-sm text-ink/85">
                  Share your occasion, preferred colors, or wedding & birthday
                  packaging ideas for a tailored arrangement.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onEnquire(
                    selectedCategory?.name ?? "Custom Gift Arrangement",
                    "Looking to plan a custom arrangement."
                  )
                }
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-burgundy-800 px-6 py-3 text-sm font-medium text-white shadow-[0_10px_24px_-8px_rgba(101,17,38,0.48)] transition-all hover:bg-burgundy-900"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
