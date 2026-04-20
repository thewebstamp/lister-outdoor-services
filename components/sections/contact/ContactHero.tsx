"use client";

import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { SITE } from "@/lib/constants";

export default function ContactHero() {
    return (
        <section
            className="relative pt-40 pb-20 overflow-hidden"
            style={{
                background:
                    "linear-gradient(160deg, var(--color-forest) 0%, var(--color-charcoal) 100%)",
            }}
        >
            {/* Animated gold glow */}
            <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-75 rounded-full blur-3xl pointer-events-none"
                animate={{ opacity: [0.15, 0.25, 0.15] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                style={{ background: "var(--color-gold)" }}
            />

            {/* Vertical lines */}
            <div
                className="absolute top-0 left-[20%] w-px h-full opacity-10 pointer-events-none"
                style={{
                    background:
                        "linear-gradient(to bottom, var(--color-gold), transparent)",
                }}
            />
            <div
                className="absolute top-0 right-[20%] w-px h-full opacity-10 pointer-events-none"
                style={{
                    background:
                        "linear-gradient(to bottom, var(--color-gold), transparent)",
                }}
            />

            <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
                <motion.span
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-xs font-semibold tracking-[0.2em] uppercase mb-6 block"
                    style={{ color: "var(--color-gold)" }}
                >
                    Lister Outdoor Services
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] mb-6"
                    style={{
                        fontFamily: "var(--font-display)",
                        color: "var(--color-cream)",
                    }}
                >
                    Let’s Talk About
                    <br />
                    <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                        Your Property
                    </em>
                </motion.h1>

                <motion.span
                    className="gold-line-center block mb-8"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                />

                <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.7 }}
                    className="text-lg leading-relaxed mb-10 max-w-xl mx-auto"
                    style={{ color: "rgba(245,240,232,0.65)", fontWeight: 300 }}
                >
                    Professional lawn care and landscaping in <strong>St. Charles, MO</strong>.
                    From routine mowing and maintenance to full landscape improvements, we
                    deliver reliable service, clean results, and free estimates with no pressure.
                </motion.p>

                <motion.a
                    href={SITE.phoneHref}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.85 }}
                    className="btn-gold inline-flex justify-center"
                >
                    <Phone size={16} />
                    Call or Text: {SITE.phone}
                </motion.a>
            </div>
        </section>
    );
}