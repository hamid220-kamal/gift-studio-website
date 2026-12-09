import Link from "next/link";
import { Gift } from "lucide-react";
import { HERO_CONTENT } from "@/data/site";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <Link
      href="#home"
      aria-label={`${HERO_CONTENT.brandName} ${HERO_CONTENT.brandTagline}`}
      className={`group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-800/40 rounded-full pr-1 ${className}`}
    >
      <span className="flex items-center justify-center text-burgundy-800 transition-transform duration-300 group-hover:scale-105">
        <Gift className="h-8 w-8 sm:h-9 sm:w-9" strokeWidth={1.35} aria-hidden="true" />
      </span>

      <span className="flex flex-col items-center leading-none">
        <span className="font-serif text-[1.4rem] sm:text-[1.65rem] font-medium tracking-[-0.01em] text-burgundy-800">
          {HERO_CONTENT.brandName}
        </span>
        <span className="mt-1 flex items-center gap-1.5 text-[8.5px] sm:text-[9.5px] font-medium tracking-[0.2em] text-burgundy-800/90 uppercase">
          <span className="h-px w-2.5 bg-burgundy-800/75" aria-hidden="true" />
          <span>{HERO_CONTENT.brandTagline}</span>
          <span className="h-px w-2.5 bg-burgundy-800/75" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}
