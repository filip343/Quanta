import { Hero } from "@/components/home/Hero";
import { FeatureGrid } from "@/components/home/FeatureGrid";
import { StepsPreview } from "@/components/home/StepsPreview";
import { TopicStrip } from "@/components/home/TopicStrip";
import { TrustBand } from "@/components/home/TrustBand";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBand />
      <FeatureGrid />
      <StepsPreview />
      <TopicStrip />
      <FinalCTA />
    </>
  );
}
