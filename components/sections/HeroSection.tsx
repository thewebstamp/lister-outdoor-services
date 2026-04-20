"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Phone, ArrowRight, ChevronDown } from "lucide-react";
import { SITE } from "@/lib/constants";

export default function HeroSection() {
    return (
        <section
            className="relative min-h-screen flex flex-col lg:flex-row overflow-hidden -mt-5 lg:mt-0 text-center lg:text-left"
            style={{ background: "var(--color-forest)" }}
        >
            {/* Full-section background gradient */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background:
                        "linear-gradient(135deg, #0a1f12 0%, #0d2818 50%, #163320 100%)",
                }}
            />

            {/* Vertical gold accent lines */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div
                    className="absolute top-0 left-[8%] w-px h-full opacity-10"
                    style={{ background: "linear-gradient(to bottom, transparent, var(--color-gold), transparent)" }}
                />
            </div>

            {/* ── LEFT: Text content ───────────────────────────────────── */}
            <div className="relative z-10 flex items-center justify-center lg:justify-start w-full lg:w-[45%] xl:w-[48%] px-6 lg:px-12 xl:px-20 pt-36 pb-16 lg:pt-0 lg:pb-0">
                <div className="w-full max-w-xl">

                    {/* Spring badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full"
                        style={{
                            background: "rgba(201,168,76,0.12)",
                            border: "1px solid rgba(201,168,76,0.3)",
                        }}
                    >
                        <span
                            className="w-2 h-2 rounded-full animate-pulse"
                            style={{ background: "var(--color-gold)" }}
                        />
                        <span
                            className="text-xs font-semibold tracking-widest uppercase"
                            style={{ color: "var(--color-gold)" }}
                        >
                            🌿 Free Estimates Available
                        </span>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="text-5xl sm:text-6xl lg:text-6xl xl:text-7xl font-bold leading-[0.95] mb-6"
                        style={{ fontFamily: "var(--font-display)", color: "var(--color-cream)" }}
                    >
                        Reliable Outdoor Care.
                        <br />
                        <em className="not-italic" style={{ color: "var(--color-gold-light)" }}>
                            Done Right.
                        </em>
                    </motion.h1>

                    {/* Gold rule */}
                    <motion.span
                        className="gold-line mb-8 block mx-auto lg:ml-0"
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        style={{ transformOrigin: "left" }}
                    />

                    {/* Sub-headline */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.7 }}
                        className="text-lg leading-relaxed mb-10"
                        style={{ color: "rgba(245,240,232,0.75)", fontWeight: 300 }}
                    >
                        Locally owned and operating in{" "}
                        <strong style={{ color: "var(--color-cream)", fontWeight: 500 }}>
                            St. Charles, Missouri
                        </strong>{" "}
                        — offering lawn mowing, landscaping, mulch, rock work, gutter cleaning,
                        aeration, overseeding, and complete property maintenance for residential and commercial clients.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.85 }}
                        className="flex flex-col justify-center lg:justify-start sm:flex-row gap-4"
                    >
                        <a href={SITE.phoneHref} className="btn-gold text-center justify-center">
                            <Phone size={16} />
                            Call {SITE.phone}
                        </a>
                        <a href="/contact" className="btn-outline text-center justify-center">
                            Get Free Quote
                            <ArrowRight size={16} />
                        </a>
                    </motion.div>

                    {/* Trust micro-copy */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 1.1 }}
                        className="mt-6 text-xs tracking-wide"
                        style={{ color: "rgba(245,240,232,0.4)" }}
                    >
                        ✓ Residential & Commercial · ✓ Reliable Service · ✓ Free Estimates
                    </motion.p>
                </div>
            </div>

            {/* ── RIGHT: Image panel (desktop) / Bottom image (mobile) ── */}
            <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full lg:w-[55%] xl:w-[52%] h-72 sm:h-96 lg:h-auto lg:min-h-screen"
            >
                <Image
                    src="/images/hero1.jpg"
                    alt="Professional lawn and outdoor services by Lister Outdoor Services"
                    fill
                    className="object-cover object-center"
                    priority
                />

                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            "linear-gradient(to right, #0d2818 0%, rgba(13,40,24,0.4) 30%, transparent 60%), linear-gradient(to top, rgba(10,24,18,0.6) 0%, transparent 40%)",
                    }}
                />

                <div
                    className="absolute top-0 left-0 right-0 h-20 lg:hidden pointer-events-none"
                    style={{
                        background: "linear-gradient(to bottom, #0d2818, transparent)",
                    }}
                />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 1.0 }}
                    className="absolute bottom-10 left-8 hidden lg:flex flex-col gap-1 p-5 rounded"
                    style={{
                        background: "rgba(13,40,24,0.85)",
                        backdropFilter: "blur(16px)",
                        border: "1px solid rgba(201,168,76,0.3)",
                        minWidth: "200px",
                    }}
                >
                    <span
                        className="text-3xl font-bold"
                        style={{ fontFamily: "var(--font-display)", color: "var(--color-gold)" }}
                    >
                        100%+
                    </span>
                    <span
                        className="text-xs tracking-[0.12em] uppercase"
                        style={{ color: "rgba(245,240,232,0.6)" }}
                    >
                        Properties maintained & serviced
                    </span>
                </motion.div>

                <div
                    className="absolute top-8 right-8 w-24 h-24 hidden lg:block pointer-events-none"
                    style={{
                        border: "1px solid rgba(201,168,76,0.35)",
                        borderLeft: "none",
                        borderBottom: "none",
                    }}
                />
                <div
                    className="absolute bottom-8 -left-px w-12 h-24 hidden lg:block pointer-events-none"
                    style={{
                        borderRight: "2px solid rgba(201,168,76,0.3)",
                    }}
                />
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.6 }}
                className="absolute bottom-6 left-8 lg:left-12 xl:left-20 flex-col items-start gap-2 hidden lg:flex"
                style={{ color: "rgba(245,240,232,0.3)" }}
            >
                <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                >
                    <ChevronDown size={18} />
                </motion.div>
            </motion.div>
        </section>
    );
}