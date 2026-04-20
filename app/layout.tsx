import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingCTA from "@/components/ui/FloatingCTA";
import { Playfair_Display, DM_Sans } from "next/font/google";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lister-outdoor-services.vercel.app"),

  title: {
    default: "Lister Outdoor Services | St. Charles, MO",
    template: "%s | Lister Outdoor Services",
  },

  description:
    "Residential and commercial lawn care and landscaping services in St. Charles, MO. Mowing, mulch installation, gutter cleaning, and more. Call or text 636-328-6381.",

  keywords: [
    "lawn care",
    "landscaping",
    "mulch installation",
    "gutter cleaning",
    "tree trimming",
    "leaf removal",
    "St. Charles MO",
    "Lister Outdoor Services",
  ],

  authors: [{ name: "Lister Outdoor Services" }],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Lister Outdoor Services",
    description:
      "Professional lawn care and landscaping services in St. Charles, MO for residential and commercial properties.",
    url: "https://lister-outdoor-services.vercel.app",
    siteName: "Lister Outdoor Services",
    images: [
      {
        url: "/images/hero1.jpg",
        width: 1200,
        height: 630,
        alt: "Lister Outdoor Services lawn care and landscaping work",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Lister Outdoor Services",
    description:
      "Reliable lawn care and landscaping services in St. Charles, MO.",
    images: ["/images/hero1.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className={`${playfair.variable} ${dmSans.variable}`} lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <FloatingCTA />
        <Footer />
      </body>
    </html>
  );
}