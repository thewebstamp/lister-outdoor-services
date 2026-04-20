"use client";

import { motion } from "framer-motion";
import { Clock, Shield, DollarSign, Zap, CheckCircle } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const reasons = [
    {
        icon: <Clock size={28} />,
        title: "Always On Time",
        description:
            "We respect your schedule. When we say we'll be there, we show up and complete the job with care and consistency.",
    },
    {
        icon: <Shield size={28} />,
        title: "Professional Workmanship",
        description:
            "Every lawn care and landscaping project is completed with attention to detail and pride in the final result.",
    },
    {
        icon: <DollarSign size={28} />,
        title: "Honest, Affordable Pricing",
        description:
            "No hidden fees or surprises. We provide clear, upfront pricing before any work begins.",
    },
    {
        icon: <Zap size={28} />,
        title: "Equipped for Any Job",
        description:
            "From weekly mowing routes to full landscaping and cleanup projects, we have the equipment and experience to handle it all.",
    },
];

const guarantees = [
    "Free, no-obligation estimates",
    "Residential & commercial services",
    "Lawn mowing, mulch, and landscaping work",
    "Locally owned & operated in St. Charles, MO",
    "Reliable equipment and consistent results",
    "Clear communication on every project",
];

export default function WhyUsSection() {
    return (
        <section
            className="relative py-28 overflow-hidden"
            style={{
                background:
                    "linear-gradient(160deg, var(--color-forest) 0%, #111a13 100%)",
            }}
        >
            {/* Gold radial glow */}
            <div
                className="absolute top-1/2 left-0 w-96 h-96 -translate-y-1/2 rounded-full blur-3xl pointer-events-none"
                style={{ background: "rgba(201,168,76,0.11)" }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                    {/* Left: Reasons */}
                    <div>
                        <Reveal>
                            <span
                                className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block"
                                style={{ color: "var(--color-gold)" }}
                            >
                                Why Choose Us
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
                                We Show Up Ready.
                                <br />
                                <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                                    Every Time.
                                </em>
                            </h2>
                        </Reveal>
                        <Reveal delay={0.15}>
                            <span className="gold-line mb-10 block" />
                        </Reveal>

                        <div className="space-y-8">
                            {reasons.map((reason, i) => (
                                <Reveal key={reason.title} delay={i * 0.1 + 0.2}>
                                    <motion.div
                                        className="flex gap-5 group"
                                        whileHover={{ x: 4 }}
                                        transition={{ duration: 0.25 }}
                                    >
                                        <div
                                            className="w-14 h-14 rounded shrink-0 flex items-center justify-center"
                                            style={{
                                                background: "rgba(201,168,76,0.1)",
                                                color: "var(--color-gold)",
                                                border: "1px solid rgba(201,168,76,0.2)",
                                            }}
                                        >
                                            {reason.icon}
                                        </div>
                                        <div>
                                            <h3
                                                className="text-base font-semibold mb-1"
                                                style={{ color: "var(--color-cream)" }}
                                            >
                                                {reason.title}
                                            </h3>
                                            <p
                                                className="text-sm leading-relaxed"
                                                style={{ color: "rgba(245,240,232,0.55)" }}
                                            >
                                                {reason.description}
                                            </p>
                                        </div>
                                    </motion.div>
                                </Reveal>
                            ))}
                        </div>
                    </div>

                    {/* Right: Guarantee box */}
                    <Reveal delay={0.3} direction="right">
                        <div
                            className="rounded p-10 relative overflow-hidden"
                            style={{
                                background: "rgba(255,255,255,0.03)",
                                border: "1px solid rgba(201,168,76,0.25)",
                            }}
                        >
                            {/* Corner accent */}
                            <div
                                className="absolute top-0 right-0 w-24 h-24 opacity-20"
                                style={{
                                    background:
                                        "linear-gradient(225deg, var(--color-gold), transparent)",
                                }}
                            />

                            <h3
                                className="text-2xl font-bold mb-2"
                                style={{
                                    fontFamily: "var(--font-display)",
                                    color: "var(--color-cream)",
                                }}
                            >
                                Our Promise to You
                            </h3>
                            <p
                                className="text-sm mb-8"
                                style={{ color: "rgba(245,240,232,0.5)" }}
                            >
                                Every property gets consistent care, attention to detail, and reliable service.
                            </p>

                            <ul className="space-y-4 mb-10">
                                {guarantees.map((item, i) => (
                                    <motion.li
                                        key={item}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.08 + 0.3 }}
                                        className="flex items-center gap-3 text-sm"
                                        style={{ color: "rgba(245,240,232,0.8)" }}
                                    >
                                        <CheckCircle
                                            size={16}
                                            style={{ color: "var(--color-gold)", flexShrink: 0 }}
                                        />
                                        {item}
                                    </motion.li>
                                ))}
                            </ul>

                            <a href="/contact" className="btn-gold w-full text-center justify-center">
                                Get My Free Estimate
                            </a>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}