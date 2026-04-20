"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";

const images = [
    { alt: "Lawn mowing and maintenance by Lister Outdoor Services", label: "Lawn Care", image: "/images/project1.jpg" },
    { alt: "Landscaping and mulch installation", label: "Landscaping", image: "/images/project2.jpg" },
    { alt: "Erosion repair and dirt work", label: "Maintenance", image: "/images/project3.jpg" },
    { alt: "Bush and tree trimming services", label: "Outdoor Service", image: "/images/project4.jpg" },
    { alt: "Fence installation and outdoor structure work", label: "Mulch & Landscaping", image: "/images/project5.jpg" },
];

export default function ServicesGalleryStrip() {
    return (
        <section
            className="relative py-24 overflow-hidden"
            style={{ background: "var(--color-charcoal)" }}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-10">
                <Reveal>
                    <span
                        className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block"
                        style={{ color: "var(--color-gold)" }}
                    >
                        Our Work
                    </span>
                </Reveal>
                <Reveal delay={0.1}>
                    <h2
                        className="text-4xl sm:text-5xl font-bold"
                        style={{
                            fontFamily: "var(--font-display)",
                            color: "var(--color-cream)",
                        }}
                    >
                        Quality Outdoor Work{" "}
                        <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                            Done Right
                        </em>
                    </h2>
                </Reveal>
            </div>

            {/* Scrollable image strip */}
            <div className="flex gap-4 px-6 lg:px-8 overflow-x-auto pb-4 scrollbar-hide">
                {images.map((img, i) => (
                    <Reveal key={img.label} delay={i * 0.08} direction="none">
                        <motion.div
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                            className="relative shrink-0 rounded overflow-hidden group"
                            style={{
                                width: "280px",
                                height: "340px",
                                border: "1px solid rgba(201,168,76,0.15)",
                            }}
                        >
                            <Image
                                src={img.image}
                                alt={img.alt}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            {/* Overlay */}
                            <div
                                className="absolute inset-0 transition-opacity duration-300"
                                style={{
                                    background:
                                        "linear-gradient(to top, rgba(10,24,18,0.85) 0%, transparent 60%)",
                                }}
                            />
                            {/* Label */}
                            <div className="absolute bottom-0 left-0 right-0 p-5">
                                <span
                                    className="text-xs font-semibold tracking-[0.15em] uppercase"
                                    style={{ color: "var(--color-gold)" }}
                                >
                                    {img.label}
                                </span>
                            </div>
                        </motion.div>
                    </Reveal>
                ))}
            </div>

            <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
        </section>
    );
}