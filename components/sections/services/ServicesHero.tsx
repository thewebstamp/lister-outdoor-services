"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/constants";

export default function ServicesHero() {
    return (
        <section className="relative min-h-[60vh] flex items-end overflow-hidden">
            {/* Background image */}
            <div className="absolute inset-0">
                <Image
                    src="/images/serve.jpg"
                    alt="Professional lawn care and landscaping services by Lister Outdoor Services"
                    fill
                    className="object-cover object-center"
                    priority
                />
                {/* Dark overlay with forest tint */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(to top, rgba(10,24,18,0.97) 0%, rgba(10,24,18,0.75) 50%, rgba(10,24,18,0.4) 100%)",
                    }}
                />
                {/* Gold vignette */}
                <div
                    className="absolute bottom-0 left-0 right-0 h-48"
                    style={{
                        background:
                            "linear-gradient(to top, var(--color-forest) 0%, transparent 100%)",
                    }}
                />
            </div>

            {/* Vertical accent line */}
            <div
                className="absolute top-0 left-[12%] w-px h-full opacity-20 pointer-events-none"
                style={{
                    background:
                        "linear-gradient(to bottom, transparent, var(--color-gold), transparent)",
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-20 pt-40 w-full">
                <motion.span
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-xs font-semibold tracking-[0.2em] uppercase mb-5 block"
                    style={{ color: "var(--color-gold)" }}
                >
                    Our Services
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] mb-6 max-w-3xl"
                    style={{
                        fontFamily: "var(--font-display)",
                        color: "var(--color-cream)",
                    }}
                >
                    Lawn Care & Outdoor
                    <br />
                    <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                        Services You Can Trust
                    </em>
                </motion.h1>

                <motion.span
                    className="gold-line mb-8 block"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    style={{ transformOrigin: "left" }}
                />

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.75 }}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    <a href={SITE.phoneHref} className="btn-gold">
                        <Phone size={16} />
                        Call or Text: {SITE.phone}
                    </a>
                    <a href="/contact" className="btn-outline">
                        Request a Quote
                        <ArrowRight size={16} />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}