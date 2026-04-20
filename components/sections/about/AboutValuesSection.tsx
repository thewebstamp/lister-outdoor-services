"use client";

import { motion } from "framer-motion";
import { Shield, Clock, HandshakeIcon, Star, Wrench, Heart } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const values = [
    {
        icon: <Clock size={26} />,
        title: "We Show Up",
        description:
            "Reliability is everything in this business. When we schedule a job, we show up on time and ready to work. No delays, no excuses — just dependable service you can count on.",
    },
    {
        icon: <Shield size={26} />,
        title: "We Do It Right",
        description:
            "We don’t rush or cut corners. Every project — from routine lawn care to full outdoor transformations — gets careful, professional workmanship built to last.",
    },
    {
        icon: <HandshakeIcon size={26} />,
        title: "We’re Straight With You",
        description:
            "Clear communication and honest pricing come standard. We explain exactly what your project needs, what it costs, and what to expect — before any work begins.",
    },
    {
        icon: <Wrench size={26} />,
        title: "We’re Properly Equipped",
        description:
            "We use professional-grade equipment to handle real outdoor work efficiently and safely. That means better results, faster turnaround, and fewer problems on your property.",
    },
    {
        icon: <Star size={26} />,
        title: "We Earn Trust",
        description:
            "Most of our work comes from repeat clients and referrals. That only happens when you consistently deliver quality results people are happy to recommend.",
    },
    {
        icon: <Heart size={26} />,
        title: "We Care About the Work",
        description:
            "This isn’t just landscaping to us — it’s local pride. We treat every property like it matters, because in our community, it does.",
    },
];

export default function AboutValuesSection() {
    return (
        <section
            className="relative py-28 overflow-hidden"
            style={{
                background: "linear-gradient(160deg, var(--color-forest) 0%, #0c1e10 100%)",
            }}
        >
            {/* Ghost text bg */}
            <div
                className="absolute left-0 top-1/2 -translate-y-1/2 text-[18vw] font-black leading-none select-none pointer-events-none opacity-[0.025] overflow-hidden"
                style={{ fontFamily: "var(--font-display)", color: "var(--color-gold)" }}
            >
                VALUES
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <Reveal>
                        <span
                            className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block"
                            style={{ color: "var(--color-gold)" }}
                        >
                            What Drives Us
                        </span>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <h2
                            className="text-4xl sm:text-5xl font-bold mb-6"
                            style={{
                                fontFamily: "var(--font-display)",
                                color: "var(--color-cream)",
                            }}
                        >
                            Built on More Than Just{" "}
                            <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                                Outdoor Work
                            </em>
                        </h2>
                    </Reveal>
                    <Reveal delay={0.15}>
                        <span className="gold-line-center block" />
                    </Reveal>
                </div>

                {/* Values grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {values.map((value, i) => (
                        <Reveal key={value.title} delay={i * 0.08}>
                            <motion.div
                                whileHover={{ y: -5 }}
                                transition={{ duration: 0.25 }}
                                className="group p-8 rounded relative overflow-hidden h-full"
                                style={{
                                    background: "rgba(255,255,255,0.03)",
                                    border: "1px solid rgba(255,255,255,0.07)",
                                    transition: "border-color 0.3s",
                                }}
                                onMouseEnter={(e) =>
                                ((e.currentTarget as HTMLElement).style.borderColor =
                                    "rgba(201,168,76,0.3)")
                                }
                                onMouseLeave={(e) =>
                                ((e.currentTarget as HTMLElement).style.borderColor =
                                    "rgba(255,255,255,0.07)")
                                }
                            >
                                {/* Gold bottom line reveal */}
                                <div
                                    className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500"
                                    style={{
                                        background:
                                            "linear-gradient(90deg, var(--color-gold), transparent)",
                                    }}
                                />

                                {/* Icon */}
                                <div
                                    className="w-12 h-12 rounded flex items-center justify-center mb-5"
                                    style={{
                                        background: "rgba(201,168,76,0.1)",
                                        color: "var(--color-gold)",
                                        border: "1px solid rgba(201,168,76,0.2)",
                                    }}
                                >
                                    {value.icon}
                                </div>

                                <h3
                                    className="text-lg font-bold mb-3"
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        color: "var(--color-cream)",
                                    }}
                                >
                                    {value.title}
                                </h3>
                                <p
                                    className="text-sm leading-relaxed"
                                    style={{ color: "rgba(245,240,232,0.55)" }}
                                >
                                    {value.description}
                                </p>
                            </motion.div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}