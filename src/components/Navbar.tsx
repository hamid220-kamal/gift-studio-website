"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { HERO_CONTENT, NAV_ITEMS } from "@/data/site";

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M20.5 11.7a8.5 8.5 0 0 1-12.56 7.46L3.5 20.5l1.38-4.27A8.5 8.5 0 1 1 20.5 11.7Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.45 8.85c.2-.45.4-.46.6-.47h.5c.17 0 .39.06.59.49.2.44.68 1.54.74 1.66.06.12.1.26.02.42-.08.15-.12.25-.24.39-.12.13-.25.3-.36.4-.12.11-.24.23-.1.46.13.23.6.97 1.29 1.58.88.78 1.62 1.02 1.86 1.14.23.11.37.09.5-.06.14-.15.58-.67.74-.9.15-.23.31-.19.52-.11.21.08 1.35.63 1.58.75.23.11.39.17.45.27.06.1.06.57-.14 1.12-.2.55-1.14 1.06-1.57 1.11-.4.05-.9.07-1.45-.1-.34-.11-.78-.25-1.34-.49-2.36-1.01-3.9-3.36-4.02-3.52-.12-.15-.96-1.26-.96-2.41 0-1.15.61-1.71.83-1.95Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header className="relative z-30 w-full px-4 pt-4 sm:px-7 sm:pt-6 lg:px-10 lg:pt-7">
      <div className="mx-auto max-w-[1360px]">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between rounded-full border border-white/60 bg-[#FFF5F7]/80 px-4 py-2.5 shadow-[0_14px_38px_-12px_rgba(101,17,38,0.16)] backdrop-blur-md transition-all duration-300 sm:px-7 sm:py-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:rounded-[40px] lg:px-9 lg:py-3.5"
        >
          <div className="justify-self-start">
            <BrandLogo />
          </div>

          {/* Desktop Links */}
          <ul className="hidden items-center justify-self-center gap-8 lg:flex xl:gap-11">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative py-2 text-[15px] xl:text-[15.5px] transition-colors duration-200 ${
                      isActive
                        ? "font-semibold text-burgundy-800"
                        : "font-medium text-ink/90 hover:text-burgundy-800"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute -inset-x-1.5 -bottom-0.5 h-[2px] origin-center rounded-full bg-burgundy-800 transition-transform duration-300 ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop WhatsApp CTA */}
          <div className="hidden items-center justify-self-end lg:flex">
            <Link
              href={HERO_CONTENT.whatsappCta.href}
              onClick={() => handleNavClick("contact")}
              className="group inline-flex items-center gap-2.5 rounded-full bg-burgundy-800 px-6 py-3 text-[14.5px] font-medium text-white shadow-[0_10px_24px_-8px_rgba(101,17,38,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-burgundy-900 hover:shadow-[0_14px_28px_-8px_rgba(101,17,38,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-800/50"
            >
              <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
              <span>{HERO_CONTENT.whatsappCta.label}</span>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.9}
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-burgundy-800/15 bg-white/65 text-burgundy-800 transition-colors hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-800/40 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        </nav>

        {/* Mobile Glass Drawer */}
        <div
          id="mobile-navigation-drawer"
          className={`overflow-hidden transition-all duration-300 ease-out lg:hidden ${
            mobileOpen
              ? "mt-3 max-h-[420px] opacity-100"
              : "pointer-events-none mt-0 max-h-0 opacity-0"
          }`}
        >
          <div className="rounded-3xl border border-white/70 bg-[#FFF6F8]/90 p-5 shadow-[0_18px_40px_-14px_rgba(101,17,38,0.2)] backdrop-blur-lg">
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => handleNavClick(item.id)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] transition-colors ${
                        isActive
                          ? "bg-burgundy-800/8 font-semibold text-burgundy-800"
                          : "font-medium text-ink/90 hover:bg-white/60 hover:text-burgundy-800"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-burgundy-800"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-4 border-t border-burgundy-800/10 pt-4">
              <Link
                href={HERO_CONTENT.whatsappCta.href}
                onClick={() => handleNavClick("contact")}
                className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-burgundy-800 px-5 py-3 text-sm font-medium text-white shadow-[0_10px_24px_-8px_rgba(101,17,38,0.45)] transition-all duration-300 hover:bg-burgundy-900"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                <span>{HERO_CONTENT.whatsappCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
