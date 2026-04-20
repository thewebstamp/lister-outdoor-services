import type { Metadata } from "next";
import AboutHero from "@/components/sections/about/AboutHero";
import AboutStorySection from "@/components/sections/about/AboutStorySection";
import AboutValuesSection from "@/components/sections/about/AboutValuesSection";
import AboutTeamSection from "@/components/sections/about/AboutTeamSection";
import AboutCTASection from "@/components/sections/about/AboutCTASection";

export const metadata: Metadata = {
    title: "About Us | Lister Outdoor Services",
    description:
        "Locally owned and operated in St. Charles, MO. Learn about Lister Outdoor Services — our commitment to reliable residential and commercial lawn care and landscaping services.",
};

export default function AboutPage() {
    return (
        <>
            <AboutHero />
            <AboutStorySection />
            <AboutValuesSection />
            <AboutTeamSection />
            <AboutCTASection />
        </>
    );
}