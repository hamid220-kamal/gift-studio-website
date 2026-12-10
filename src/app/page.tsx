import { HeroSection } from "@/components/HeroSection";
import { StudioSections } from "@/components/StudioSections";

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <StudioSections />
    </main>
  );
}
