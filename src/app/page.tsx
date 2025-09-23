import {
  CallToActionSection,
  FeatureCardsSection,
  FeatureTabsSection,
  HeroSection,
  HowItWorksSection,
  StatsSection,
  TestimonialCarouselSection,
  TrustedPartnersSection,
} from "@/components/landing/sections";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <HeroSection />
      <TrustedPartnersSection />
      <FeatureCardsSection />
      <HowItWorksSection />
      <FeatureTabsSection />
      <TestimonialCarouselSection />
      <StatsSection />
      <CallToActionSection />
    </main>
  );
}
