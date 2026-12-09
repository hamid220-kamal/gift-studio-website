"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, MessageCircle, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { HERO_CONTENT, NAV_ITEMS } from "@/data/site";

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  const handleNavClick = (id: string) => {
    setActiveId(id);
    setMobileOpen(false);
  };

  return (
    <header className="relative z-30 w-full px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <nav
          aria-label="Primary Navigation"
          className="flex items-center justify-between rounded-full border border-white/75 bg-[#FFF6F8]/75 px-4 py-2.5 shadow-[0_12px_36px_-12px_rgba(104,19,41,0.16)] backdrop-blur-md transition-all duration-300 sm:px-6 lg:px-8 lg:py-3"
        >
          <BrandLogo />

          {/* Desktop Links */}
          <ul className="hidden items-center gap-8 lg:flex xl:gap-10">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    className={`relative py-2 text-[15px] transition-colors duration-200 ${
                      isActive
                        ? "font-semibold text-burgundy-800"
                        : "font-medium text-ink/85 hover:text-burgundy-800"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-burgundy-800 transition-transform duration-300 origin-center ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop WhatsApp CTA */}
          <div className="hidden lg:flex items-center">
            <Link
              href={HERO_CONTENT.whatsappCta.href}
              className="group inline-flex items-center gap-2.5 rounded-full bg-burgundy-800 px-5 py-2.5 text-sm font-medium text-white shadow-[0_10px_24px_-8px_rgba(104,19,41,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-burgundy-900 hover:shadow-[0_14px_28px_-8px_rgba(104,19,41,0.6)] focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-800/50"
            >
              <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-burgundy-800/15 bg-white/60 text-burgundy-800 transition-colors hover:bg-white/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-800/40 lg:hidden"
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
              ? "mt-3 max-h-[400px] opacity-100"
              : "pointer-events-none mt-0 max-h-0 opacity-0"
          }`}
        >
          <div className="rounded-3xl border border-white/75 bg-[#FFF6F8]/88 p-5 shadow-[0_18px_40px_-14px_rgba(104,19,41,0.2)] backdrop-blur-lg">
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
                onClick={() => setMobileOpen(false)}
                className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-burgundy-800 px-5 py-3 text-sm font-medium text-white shadow-[0_10px_24px_-8px_rgba(104,19,41,0.45)] transition-all duration-300 hover:bg-burgundy-900"
              >
                <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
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
