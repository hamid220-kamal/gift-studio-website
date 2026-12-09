import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FeatureStrip } from "@/components/FeatureStrip";
import { Navbar } from "@/components/Navbar";
import { HERO_CONTENT } from "@/data/site";

function HeartFlourish() {
  return (
    <svg
      viewBox="0 0 116 32"
      fill="none"
      aria-hidden="true"
      className="h-7 w-24 shrink-0 text-burgundy-800/85 sm:h-8 sm:w-28"
    >
      <path
        d="M2 23.5C20 27.5 38 25.5 50 20.5C42 15.5 38 10.5 41 5.8C43.2 2.4 48 3 50 8C52 3 56.8 2.4 59 5.8C62 10.5 58 15.5 50 20.5C66 25.5 88 26.5 114 16.5"
        stroke="currentColor"
        strokeWidth="1.4"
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
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-[#FBE3E9] via-[#F6CFD9] to-[#F1C1CE]"
    >
      {/* Ambient studio softbox lighting & warm bokeh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-28 -left-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,248,250,0.85)_0%,rgba(255,248,250,0)_70%)]" />
        <div className="absolute top-[18%] right-[30%] h-24 w-24 rounded-full bg-[#FFE6BA]/45 blur-2xl animate-bokeh" />
        <div
          className="absolute top-[28%] right-[36%] h-14 w-14 rounded-full bg-[#FFF1D6]/55 blur-xl animate-bokeh"
          style={{ animationDelay: "1.8s" }}
        />
        <div
          className="absolute top-[12%] right-[16%] h-20 w-20 rounded-full bg-[#FFE4B8]/40 blur-2xl animate-bokeh"
          style={{ animationDelay: "3.2s" }}
        />
      </div>

      {/* Top Glass Navbar */}
      <Navbar />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-8 pb-6 sm:px-8 sm:pt-10 lg:px-12 lg:py-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Copy & CTA */}
          <div className="relative z-20 flex flex-col items-start lg:col-span-6 xl:col-span-5">
            <div
              className="animate-fade-up flex items-center gap-2 sm:gap-3"
              style={{ animationDelay: "60ms" }}
            >
              <p className="font-script text-[2.05rem] leading-[1.15] text-burgundy-800 sm:text-[2.6rem] lg:text-[2.85rem]">
                {HERO_CONTENT.eyebrowScript}
              </p>
              <HeartFlourish />
            </div>

            <h1
              className="animate-fade-up mt-1 font-serif text-[3.55rem] font-semibold leading-[0.94] tracking-[-0.025em] text-burgundy-800 sm:text-[4.85rem] lg:text-[5.65rem] xl:text-[6.1rem]"
              style={{ animationDelay: "140ms" }}
            >
              {HERO_CONTENT.headline}
            </h1>

            <p
              className="animate-fade-up mt-5 max-w-[390px] text-[15.5px] leading-[1.6] text-ink/90 sm:mt-6 sm:text-[18px]"
              style={{ animationDelay: "220ms" }}
            >
              {HERO_CONTENT.supportingText}
            </p>

            <div
              className="animate-fade-up mt-7 sm:mt-8"
              style={{ animationDelay: "300ms" }}
            >
              <Link
                href={HERO_CONTENT.primaryCta.href}
                className="group inline-flex items-center gap-3 rounded-full bg-burgundy-800 px-7 py-3.5 text-[15px] font-medium text-white shadow-[0_14px_30px_-10px_rgba(104,19,41,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-burgundy-900 hover:shadow-[0_18px_36px_-10px_rgba(104,19,41,0.68)] focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-800/50"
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

          {/* Right Gift Arrangement Visual (mobile card -> desktop studio backdrop) */}
          <div className="lg:col-span-6 xl:col-span-7">
            <div
              className="animate-soft-reveal relative mx-auto aspect-[16/10] w-full max-w-2xl overflow-hidden rounded-[28px] border border-white/65 shadow-[0_22px_50px_-18px_rgba(104,19,41,0.28)] lg:pointer-events-none lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:aspect-auto lg:h-full lg:w-[82%] lg:max-w-none lg:rounded-none lg:border-0 lg:shadow-none lg:[mask-image:linear-gradient(to_right,transparent_0%,black_22%,black_100%)]"
              style={{ animationDelay: "160ms" }}
            >
              <Image
                src={HERO_CONTENT.heroImage.src}
                alt={HERO_CONTENT.heroImage.alt}
                fill
                preload
                fetchPriority="high"
                sizes="(max-width: 1024px) 92vw, 82vw"
                className="object-cover object-[68%_58%] lg:object-[72%_60%]"
              />
              {/* Soft blush studio blend on desktop so text & bottom bar sit cleanly */}
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#F6D3DD]/75 via-[#F6D3DD]/15 to-transparent"
              />
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#FBE3E9]/65 to-transparent"
              />
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F2C3D0]/70 to-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Feature Strip */}
      <FeatureStrip />
    </section>
  );
}
