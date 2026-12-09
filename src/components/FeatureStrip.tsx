import { Gem, Gift, Heart, Star } from "lucide-react";
import { FEATURE_ITEMS, type FeatureIconKey } from "@/data/site";

const ICON_MAP: Record<FeatureIconKey, typeof Gift> = {
  gift: Gift,
  gem: Gem,
  heart: Heart,
  star: Star,
};

export function FeatureStrip() {
  return (
    <section
      aria-label="Studio Highlights"
      className="animate-fade-up relative z-20 mx-auto w-full max-w-[960px] px-4 pb-6 sm:px-6 sm:pb-8"
      style={{ animationDelay: "360ms" }}
    >
      <div className="rounded-[26px] border border-white/75 bg-[#FFF6F8]/80 px-3 py-4 shadow-[0_18px_45px_-16px_rgba(104,19,41,0.18)] backdrop-blur-md sm:rounded-[30px] sm:px-6 sm:py-5">
        <ul className="grid grid-cols-2 gap-y-5 md:grid-cols-4 md:gap-y-0 md:divide-x md:divide-burgundy-800/15">
          {FEATURE_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <li
                key={item.id}
                className="group flex flex-col items-center justify-center px-3 text-center sm:px-5"
              >
                <span className="mb-2 flex h-9 w-9 items-center justify-center rounded-full text-burgundy-800 transition-transform duration-300 group-hover:-translate-y-0.5">
                  <Icon className="h-6 w-6" strokeWidth={1.45} aria-hidden="true" />
                </span>
                <span className="text-[13px] font-medium leading-[1.35] text-ink sm:text-[14px]">
                  {item.lines[0]}
                  <br />
                  {item.lines[1]}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
