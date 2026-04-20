"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";

const steps = [
    {
        number: "01",
        title: "You Reach Out",
        description:
            "Call, text, or message us on Facebook. Tell us what you need — from lawn mowing to landscaping or cleanup work. We respond quickly.",
    },
    {
        number: "02",
        title: "Free On-Site Estimate",
        description:
            "We come to your property in St. Charles and surrounding areas, assess the job, and give you a clear, honest quote with no hidden fees or pressure.",
    },
    {
        number: "03",
        title: "We Get to Work",
        description:
            "Once approved, we schedule the job and show up with professional equipment ready to work. From mowing to mulch, rock, or cleanups — we handle it all.",
    },
    {
        number: "04",
        title: "You Love the Result",
        description:
            "We complete the work with attention to detail, clean up the site, and make sure your property looks clean, maintained, and well cared for.",
    },
];

export default function ServicesProcessSection() {
    return (
        <section
            className="relative py-28 overflow-hidden"
            style={{
                background: "linear-gradient(160deg, #0a1812 0%, var(--color-forest-mid) 100%)",
                borderTop: "1px solid rgba(201,168,76,0.12)",
            }}
        >
            {/* Decorative large number in background */}
            <div
                className="absolute right-0 top-1/2 -translate-y-1/2 text-[25vw] font-black leading-none select-none pointer-events-none opacity-[0.025] overflow-hidden"
                style={{ fontFamily: "var(--font-display)", color: "var(--color-gold)" }}
            >
                HOW
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header */}
                <div className="mb-16">
                    <Reveal>
                        <span
                            className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block"
                            style={{ color: "var(--color-gold)" }}
                        >
                            How It Works
                        </span>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <h2
                            className="text-4xl sm:text-5xl font-bold leading-tight max-w-xl"
                            style={{
                                fontFamily: "var(--font-display)",
                                color: "var(--color-cream)",
                            }}
                        >
                            Simple Process,{" "}
                            <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                                Reliable Service
                            </em>
                        </h2>
                    </Reveal>
                    <Reveal delay={0.15}>
                        <span className="gold-line mt-6 block" />
                    </Reveal>
                </div>

                {/* Steps */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {steps.map((step, i) => (
                        <Reveal key={step.number} delay={i * 0.12}>
                            <div className="relative">
                                {/* Connector line (desktop) */}
                                {i < steps.length - 1 && (
                                    <div
                                        className="hidden lg:block absolute top-8 left-full w-full h-px -translate-x-4 z-0"
                                        style={{
                                            background:
                                                "linear-gradient(90deg, rgba(201,168,76,0.4), rgba(201,168,76,0.1))",
                                        }}
                                    />
                                )}

                                {/* Step number */}
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.2 }}
                                    className="w-16 h-16 rounded flex items-center justify-center mb-6 relative z-10"
                                    style={{
                                        background: "rgba(201,168,76,0.1)",
                                        border: "1px solid rgba(201,168,76,0.3)",
                                    }}
                                >
                                    <span
                                        className="text-xl font-black"
                                        style={{
                                            fontFamily: "var(--font-display)",
                                            color: "var(--color-gold)",
                                        }}
                                    >
                                        {step.number}
                                    </span>
                                </motion.div>

                                <h3
                                    className="text-lg font-bold mb-3"
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        color: "var(--color-cream)",
                                    }}
                                >
                                    {step.title}
                                </h3>
                                <p
                                    className="text-sm leading-relaxed"
                                    style={{ color: "rgba(245,240,232,0.55)" }}
                                >
                                    {step.description}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}