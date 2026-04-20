"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

export default function AboutTeamSection() {
    return (
        <section
            className="relative py-28 overflow-hidden"
            style={{ background: "var(--color-charcoal)" }}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-center">

                    {/* Image — takes 2 cols */}
                    <Reveal direction="left" className="lg:col-span-2">
                        <div className="relative">
                            <div
                                className="relative h-130 rounded overflow-hidden"
                                style={{ border: "1px solid rgba(201,168,76,0.2)" }}
                            >
                                <Image
                                    src="/images/Project2.jpg"
                                    alt="Owner — Lister Outdoor Services"
                                    fill
                                    className="object-cover object-top"
                                />
                                {/* Tint */}
                                <div
                                    className="absolute inset-0"
                                    style={{
                                        background:
                                            "linear-gradient(to top, rgba(10,24,18,0.6) 0%, transparent 50%)",
                                    }}
                                />
                            </div>

                            {/* Name card overlay */}
                            <div className="absolute bottom-0 left-0 right-0 p-6">
                                <p
                                    className="text-xl font-bold"
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        color: "var(--color-cream)",
                                    }}
                                >
                                    Lister Outdoor Services
                                </p>
                                <p
                                    className="text-xs tracking-[0.15em] uppercase mt-1"
                                    style={{ color: "var(--color-gold)" }}
                                >
                                    Owner & Operator
                                </p>
                            </div>

                            {/* Gold corner */}
                            <div
                                className="absolute -bottom-3 -right-3 w-12 h-12 pointer-events-none"
                                style={{
                                    border: "2px solid var(--color-gold)",
                                    borderLeft: "none",
                                    borderTop: "none",
                                    opacity: 0.5,
                                }}
                            />
                        </div>
                    </Reveal>

                    {/* Text — takes 3 cols */}
                    <div className="lg:col-span-3">
                        <Reveal>
                            <span
                                className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block"
                                style={{ color: "var(--color-gold)" }}
                            >
                                Meet the Owner
                            </span>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <h2
                                className="text-4xl sm:text-5xl font-bold leading-tight mb-6"
                                style={{
                                    fontFamily: "var(--font-display)",
                                    color: "var(--color-cream)",
                                }}
                            >
                                The Person Behind
                                <br />
                                <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                                    Every Project
                                </em>
                            </h2>
                        </Reveal>

                        <Reveal delay={0.15}>
                            <span className="gold-line mb-8 block" />
                        </Reveal>

                        {/* Pull quote */}
                        <Reveal delay={0.2}>
                            <motion.div
                                className="relative p-7 rounded mb-8"
                                style={{
                                    background: "rgba(201,168,76,0.07)",
                                    border: "1px solid rgba(201,168,76,0.2)",
                                }}
                            >
                                <Quote
                                    size={32}
                                    className="absolute top-4 right-5 opacity-20"
                                    style={{ color: "var(--color-gold)" }}
                                />
                                <p
                                    className="text-lg leading-relaxed italic"
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        color: "var(--color-cream)",
                                        fontStyle: "italic",
                                    }}
                                >
                                    &ldquo;Lister Outdoor Services was built on a simple idea — show up,
                                    do the work right, and treat every property like it matters.
                                    That standard still drives everything we do today.&rdquo;
                                </p>
                                <p
                                    className="mt-4 text-xs tracking-[0.12em] uppercase"
                                    style={{ color: "var(--color-gold)" }}
                                >
                                    — Owner, Lister Outdoor Services
                                </p>
                            </motion.div>
                        </Reveal>

                        <Reveal delay={0.25}>
                            <p
                                className="text-base leading-relaxed mb-5"
                                style={{ color: "rgba(245,240,232,0.65)", fontWeight: 300 }}
                            >
                                Lister Outdoor Services was founded with one goal in mind:
                                provide reliable, high-quality outdoor work that homeowners can
                                trust without hesitation. From routine maintenance to full
                                property transformations, every job is handled with care and
                                consistency.
                            </p>
                        </Reveal>

                        <Reveal delay={0.3}>
                            <p
                                className="text-base leading-relaxed"
                                style={{ color: "rgba(245,240,232,0.65)", fontWeight: 300 }}
                            >
                                We stay hands-on from start to finish — from the first estimate
                                to the final walkthrough. When you hire Lister Outdoor Services,
                                you’re not dealing with a faceless crew. You’re working with a
                                team that takes pride in doing things the right way, every time.
                            </p>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}