import type { Metadata } from "next";
import GalleryPage from "@/components/sections/gallery/GalleryPage";

export const metadata: Metadata = {
    title: "Project Gallery | Lister Outdoor Services",
    description:
        "Browse completed lawn care and landscaping projects from Lister Outdoor Services in St. Charles, MO and surrounding areas.",
};

export default function Gallery() {
    return <GalleryPage />;
}