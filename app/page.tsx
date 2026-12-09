import { Hero } from "@/components/sections/hero";
import { Intro } from "@/components/sections/intro";
import { FeaturedWorks } from "@/components/sections/featured-works";
import { JourneyPreview } from "@/components/sections/journey-preview";
import { ClosingCta } from "@/components/sections/closing-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <FeaturedWorks />
      <JourneyPreview />
      <ClosingCta />
    </>
  );
}
