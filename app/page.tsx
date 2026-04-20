import HeroSection from "@/components/sections/HeroSection";
import StatsSection from "@/components/sections/StatsSection";
import ServicesOverview from "@/components/sections/ServicesOverview";
import WhyUsSection from "@/components/sections/WhyUsSection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import SpringSpecialSection from "@/components/sections/SpringSpecialSection";
import ServiceAreaSection from "@/components/sections/ServiceAreaSection";
import HomeCTASection from "@/components/sections/HomeCTASection";
import ImageSection from "@/components/sections/ImageSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <ServicesOverview />
      <WhyUsSection />
      <ImageSection />
      <SpringSpecialSection />
      <ReviewsSection />
      <ServiceAreaSection />
      <HomeCTASection />
    </>
  );
}