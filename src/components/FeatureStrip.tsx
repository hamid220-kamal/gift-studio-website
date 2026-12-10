import { FeatureIcon } from "@/components/FeatureIcon";
import { FEATURE_ITEMS } from "@/data/site";

export function FeatureStrip() {
  return (
    <section
      aria-label="Studio Highlights"
      className="animate-fade-up relative z-20 mx-auto w-full max-w-[820px] px-4 pb-4 sm:px-6 sm:pb-5 lg:pb-6"
      style={{ animationDelay: "320ms" }}
    >
      <div className="rounded-[28px] border border-white/65 bg-[#FFF5F7]/88 px-3 py-3 shadow-[0_18px_44px_-16px_rgba(101,17,38,0.18)] backdrop-blur-md sm:px-5 sm:py-3.5 md:rounded-full lg:px-7">
        <ul className="grid grid-cols-2 gap-y-3.5 md:grid-cols-4 md:gap-y-0 md:divide-x md:divide-burgundy-800/15">
          {FEATURE_ITEMS.map((item) => (
            <li
              key={item.id}
              className="group flex flex-col items-center justify-center px-2.5 text-center sm:px-4"
            >
              <span className="mb-1 flex h-6 w-6 items-center justify-center rounded-full text-burgundy-800 transition-transform duration-300 group-hover:-translate-y-0.5 sm:mb-1.5">
                <FeatureIcon
                  icon={item.icon}
                  className="h-[19px] w-[19px] sm:h-[21px] sm:w-[21px]"
                  strokeWidth={1.45}
                />
              </span>
              <span className="text-[11.5px] font-medium leading-[1.3] text-ink sm:text-[12.5px]">
                {item.lines[0]}
                <br />
                {item.lines[1]}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
