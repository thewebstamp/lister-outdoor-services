import type { Metadata } from "next";
import ContactHero from "@/components/sections/contact/ContactHero";
import ContactFormSection from "@/components/sections/contact/ContactFormSection";
import ContactInfoSection from "@/components/sections/contact/ContactInfoSection";

export const metadata: Metadata = {
    title: "Contact Us | Lister Outdoor Services",
    description:
        "Get your free estimate today. Call or text Lister Outdoor Services for residential and commercial lawn care and landscaping in St. Charles, MO and surrounding areas at 636-328-6381.",
};

export default function ContactPage() {
    return (
        <>
            <ContactHero />
            <ContactFormSection />
            <ContactInfoSection />
        </>
    );
}