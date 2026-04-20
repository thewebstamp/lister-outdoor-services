"use client";

import { motion } from "framer-motion";
import { Phone, ArrowRight, Sparkles } from "lucide-react";
import { SITE } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

export default function SpringSpecialSection() {
    return (
        <section className="relative py-20 overflow-hidden">
            {/* Background */}
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "linear-gradient(135deg, #0a1f12 0%, var(--color-forest-mid) 50%, #0a1f12 100%)",
                }}
            />

            {/* Animated gold radial */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{ opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    background:
                        "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(201,168,76,0.12) 0%, transparent 70%)",
                }}
            />

            {/* Horizontal gold lines */}
            <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                    background:
                        "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
                    opacity: 0.8,
                }}
            />
            <div
                className="absolute bottom-0 left-0 right-0 h-px"
                style={{
                    background:
                        "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
                    opacity: 0.8,
                }}
            />

            <div
                className="absolute inset-0 opacity-[0.1] pointer-events-none"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(201,168,76,0.7) 60px, rgba(201,168,76,0.5) 61px), repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(201,168,76,0.7) 60px, rgba(201,168,76,0.7) 61px)",
                }}
            />

            <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
                <Reveal>
                    <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full"
                        style={{
                            background: "rgba(201,168,76,0.12)",
                            border: "1px solid rgba(201,168,76,0.35)",
                        }}
                    >
                        <Sparkles size={14} style={{ color: "var(--color-gold)" }} />
                        <span
                            className="text-xs font-semibold tracking-[0.15em] uppercase"
                            style={{ color: "var(--color-gold)" }}
                        >
                            Limited Time — Seasonal Availability
                        </span>
                    </div>
                </Reveal>

                <Reveal delay={0.1}>
                    <h2
                        className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
                        style={{
                            fontFamily: "var(--font-display)",
                            color: "var(--color-cream)",
                        }}
                    >
                        Get Your Property{" "}
                        <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                            Looking Its Best
                        </em>
                    </h2>
                </Reveal>

                <Reveal delay={0.2}>
                    <p
                        className="text-lg leading-relaxed mb-10 max-w-xl mx-auto"
                        style={{ color: "rgba(245,240,232,0.65)", fontWeight: 300 }}
                    >
                        Weekly mowing slots and seasonal landscaping appointments are limited.
                        Call or text today to get on the schedule before availability fills up.
                    </p>
                </Reveal>

                <Reveal delay={0.3}>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href={SITE.phoneHref} className="btn-gold justify-center">
                            <Phone size={16} />
                            Call or Text {SITE.phone}
                        </a>
                        <a href="/contact" className="btn-outline justify-center">
                            Request Estimate
                            <ArrowRight size={16} />
                        </a>
                    </div>
                </Reveal>

                <Reveal delay={0.4}>
                    <p
                        className="mt-6 text-xs"
                        style={{ color: "rgba(245,240,232,0.35)" }}
                    >
                        Free estimates · Residential & commercial service · St. Charles, MO
                    </p>
                </Reveal>
            </div>
        </section>
    );
}