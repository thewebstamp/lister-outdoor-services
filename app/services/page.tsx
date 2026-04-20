import type { Metadata } from "next";
import ServicesHero from "@/components/sections/services/ServicesHero";
import ServicesCategoriesSection from "@/components/sections/services/ServicesCategoriesSection";
import ServicesProcessSection from "@/components/sections/services/ServicesProcessSection";
import ServicesGalleryStrip from "@/components/sections/services/ServicesGalleryStrip";
import ServicesCTASection from "@/components/sections/services/ServicesCTASection";

export const metadata: Metadata = {
    title: "Our Services | Lister Outdoor Services",
    description:
        "Residential and commercial lawn care and landscaping services including mowing, mulch installation, rock installation, tree trimming, gutter cleaning, leaf removal, bush trimming, and junk hauling in St. Charles, MO. Call or text 636-328-6381.",
};

export default function ServicesPage() {
    return (
        <>
            <ServicesHero />
            <ServicesCategoriesSection />
            <ServicesProcessSection />
            <ServicesGalleryStrip />
            <ServicesCTASection />
        </>
    );
}