import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FeatureStrip } from "@/components/FeatureStrip";
import { Navbar } from "@/components/Navbar";
import { HERO_CONTENT } from "@/data/site";

function HeartFlourish() {
  return (
    <svg
      viewBox="0 0 132 42"
      fill="none"
      aria-hidden="true"
      className="h-8 w-24 shrink-0 text-burgundy-800/85 sm:h-9 sm:w-28 lg:h-10 lg:w-32"
    >
      <path
        d="M3 29C22 33 44 30 58 22C47 16 42 9.5 46.5 4.8C49.8 1.4 55.8 2.8 58 9.2C60.2 2.8 66.2 1.4 69.5 4.8C74 9.5 69 16 58 22C75 29 101 29.5 129 19.5"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-[#FCE6EC] via-[#F7D3DD] to-[#F2C3D0]"
    >
      {/* Full-bleed desktop studio arrangement backdrop (underneath navbar & feature strip) */}
      <div
        aria-hidden="true"
        className="animate-soft-reveal pointer-events-none absolute inset-0 hidden lg:block"
      >
        <Image
          src={HERO_CONTENT.heroImage.src}
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[72%_58%] xl:object-[68%_56%]"
        />
        {/* Subtle warm blush wash on left side only to keep headline contrast effortless */}
        <div className="absolute inset-y-0 left-0 w-[48%] bg-gradient-to-r from-[#F9D8E1]/65 via-[#F7D4DD]/22 to-transparent" />
      </div>

      {/* Top Glass Navbar */}
      <Navbar />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-5 pt-7 pb-6 sm:px-8 sm:pt-9 lg:px-12 lg:py-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Copy & Primary CTA */}
          <div className="relative z-20 flex flex-col items-start lg:col-span-6 xl:col-span-6">
            <div
              className="animate-fade-up flex flex-wrap items-center gap-2 sm:flex-nowrap sm:gap-2.5"
              style={{ animationDelay: "60ms" }}
            >
              <p className="font-script text-[2.1rem] leading-[1.08] text-burgundy-800 sm:whitespace-nowrap sm:text-[2.65rem] lg:text-[2.85rem] xl:text-[3.15rem]">
                {HERO_CONTENT.eyebrowScript}
              </p>
              <HeartFlourish />
            </div>

            <h1
              className="animate-fade-up mt-1 font-serif text-[3.85rem] font-bold leading-[0.92] tracking-[-0.025em] text-burgundy-800 sm:text-[5.2rem] lg:text-[6.1rem] xl:text-[6.85rem]"
              style={{ animationDelay: "130ms" }}
            >
              {HERO_CONTENT.headline}
            </h1>

            <p
              className="animate-fade-up mt-5 max-w-[400px] text-[16px] leading-[1.52] text-ink/95 sm:mt-6 sm:max-w-[420px] sm:text-[18.5px] lg:text-[19.5px]"
              style={{ animationDelay: "200ms" }}
            >
              {HERO_CONTENT.supportingText}
            </p>

            <div
              className="animate-fade-up mt-7 sm:mt-8"
              style={{ animationDelay: "260ms" }}
            >
              <Link
                href={HERO_CONTENT.primaryCta.href}
                className="group inline-flex items-center gap-3 rounded-full bg-burgundy-800 px-7 py-3.5 text-[15px] font-medium text-white shadow-[0_14px_30px_-10px_rgba(101,17,38,0.52)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-burgundy-900 hover:shadow-[0_18px_36px_-10px_rgba(101,17,38,0.64)] focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-800/50 sm:px-8 sm:py-4 sm:text-[16px]"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Mobile & Tablet Gift Arrangement Showcase */}
          <div className="lg:hidden">
            <div
              className="animate-soft-reveal relative mx-auto aspect-[3/2] w-full max-w-2xl overflow-hidden rounded-[28px] border border-white/60 shadow-[0_22px_50px_-18px_rgba(101,17,38,0.28)]"
              style={{ animationDelay: "160ms" }}
            >
              <Image
                src={HERO_CONTENT.heroImage.src}
                alt={HERO_CONTENT.heroImage.alt}
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 1024px) 94vw, 100vw"
                className="object-cover object-[76%_54%]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Floating Feature Strip */}
      <FeatureStrip />
    </section>
  );
}
