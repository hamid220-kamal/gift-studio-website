"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { FeatureIcon } from "@/components/FeatureIcon";
import { COLLECTION_CATEGORIES, HERO_CONTENT } from "@/data/site";

export function StudioSections() {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    COLLECTION_CATEGORIES[0].enquiryTopic
  );
  const [occasionNote, setOccasionNote] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  const composedMessage = `Hello Surprise Gift Studio! I would like to enquire about ${selectedCategory}.${
    occasionNote.trim() ? ` Details: ${occasionNote.trim()}` : ""
  }`;

  const whatsappHref = HERO_CONTENT.whatsappNumber
    ? `https://wa.me/${HERO_CONTENT.whatsappNumber}?text=${encodeURIComponent(
        composedMessage
      )}`
    : null;

  const handleCategoryPick = (topic: string) => {
    setSelectedCategory(topic);
    const contactEl = document.getElementById("contact");
    contactEl?.scrollIntoView({ behavior: "smooth" });
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Our Products / Collection Section */}
      <section
        id="products"
        className="scroll-mt-8 bg-gradient-to-b from-[#F4C8D4] via-[#FCEEF2] to-[#FFF6F8] px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1200px]">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-script text-3xl text-burgundy-800 sm:text-4xl">
              Curated with Care
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold tracking-[-0.02em] text-burgundy-800 sm:text-5xl">
              Our Collection
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink/85 sm:text-lg">
              {HERO_CONTENT.supportingText}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COLLECTION_CATEGORIES.map((category) => (
              <article
                key={category.id}
                className="flex flex-col justify-between rounded-[28px] border border-white/80 bg-[#FFF8FA]/85 p-6 shadow-[0_16px_40px_-18px_rgba(101,17,38,0.16)] backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1"
              >
                <div>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blush-100 text-burgundy-800">
                    <FeatureIcon
                      icon={category.icon}
                      className="h-6 w-6"
                      strokeWidth={1.5}
                    />
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-burgundy-800">
                    {category.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/80">
                    {category.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleCategoryPick(category.enquiryTopic)}
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-burgundy-800 transition-colors hover:text-burgundy-900"
                >
                  <span>Enquire about this</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section
        id="about"
        className="scroll-mt-8 bg-[#FFF6F8] px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[1100px] rounded-[34px] border border-blush-200 bg-gradient-to-br from-[#FCEEF2] via-[#FFF6F8] to-[#F9DDE5] p-8 shadow-[0_22px_55px_-22px_rgba(101,17,38,0.16)] sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-script text-3xl text-burgundy-800 sm:text-4xl">
                About Us
              </p>
              <h2 className="mt-1 font-serif text-3xl font-bold tracking-[-0.02em] text-burgundy-800 sm:text-4xl">
                {HERO_CONTENT.brandName} {HERO_CONTENT.brandTagline}
              </h2>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-ink/90 sm:text-[17px] lg:col-span-7">
              <p>
                At Surprise Gift Studio, every arrangement is designed around a
                simple idea: {HERO_CONTENT.supportingText.toLowerCase()}
              </p>
              <p>
                From ribbons and keepsake boxes to blooms, candles, and personal
                notes, each piece is composed to make every moment feel truly
                personal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact / WhatsApp Enquiry Section */}
      <section
        id="contact"
        className="scroll-mt-8 bg-gradient-to-b from-[#FFF6F8] to-[#F6CFD9] px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-[820px] rounded-[34px] border border-white/75 bg-[#FFF7F9]/88 p-7 shadow-[0_24px_60px_-20px_rgba(101,17,38,0.2)] backdrop-blur-md sm:p-10">
          <div className="text-center">
            <p className="font-script text-3xl text-burgundy-800 sm:text-4xl">
              Get in Touch
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold tracking-[-0.02em] text-burgundy-800 sm:text-4xl">
              Enquire on WhatsApp
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/85 sm:text-base">
              Select a gift style and add any occasion details to prepare your
              enquiry message.
            </p>
          </div>

          <div className="mt-8 space-y-5">
            <div>
              <label className="block text-xs font-semibold tracking-wider text-burgundy-800 uppercase">
                Gift Category
              </label>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {COLLECTION_CATEGORIES.map((category) => {
                  const isSelected = selectedCategory === category.enquiryTopic;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setSelectedCategory(category.enquiryTopic)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                        isSelected
                          ? "bg-burgundy-800 text-white shadow-sm"
                          : "border border-burgundy-800/15 bg-white/80 text-ink hover:border-burgundy-800/35"
                      }`}
                    >
                      {category.enquiryTopic}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="occasion-note"
                className="block text-xs font-semibold tracking-wider text-burgundy-800 uppercase"
              >
                Occasion or Note (Optional)
              </label>
              <textarea
                id="occasion-note"
                rows={3}
                value={occasionNote}
                onChange={(e) => setOccasionNote(e.target.value)}
                placeholder="Share the occasion, preferred colors, or personalization idea..."
                className="mt-2 w-full rounded-2xl border border-burgundy-800/15 bg-white/90 px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-burgundy-800 focus:outline-none"
              />
            </div>

            <div className="rounded-2xl border border-burgundy-800/10 bg-blush-50/90 p-4 text-sm text-ink/90">
              <p className="text-xs font-semibold tracking-wider text-burgundy-800/80 uppercase">
                Ready-to-Send Enquiry
              </p>
              <p className="mt-1.5 leading-relaxed">{composedMessage}</p>
            </div>

            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-burgundy-800 px-7 py-3.5 text-sm font-medium text-white shadow-[0_12px_28px_-10px_rgba(101,17,38,0.5)] transition-all hover:bg-burgundy-900 sm:w-auto"
                >
                  <span>Continue to WhatsApp</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-burgundy-800/25 bg-white px-7 py-3.5 text-sm font-medium text-burgundy-800 transition-colors hover:bg-blush-50 sm:w-auto"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Message Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Enquiry Message</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
