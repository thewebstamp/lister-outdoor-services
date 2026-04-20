"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Leaf, Shovel, Hammer, ArrowRight } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

const icons: Record<string, React.ReactNode> = {
    leaf: <Leaf size={20} />,
    shovel: <Shovel size={20} />,
    hammer: <Hammer size={20} />,
};

export default function ServicesOverview() {
    return (
        <section
            className="relative py-28 overflow-hidden"
            style={{ background: "var(--color-charcoal)" }}
        >
            <div
                className="absolute inset-0 opacity-[0.05] pointer-events-none"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(201,168,76,0.5) 60px, rgba(201,168,76,0.5) 61px), repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(201,168,76,0.5) 60px, rgba(201,168,76,0.5) 61px)",
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                <div className="mb-16">
                    <Reveal>
                        <span
                            className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block"
                            style={{ color: "var(--color-gold)" }}
                        >
                            Our Services
                        </span>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <h2
                            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight max-w-2xl"
                            style={{ fontFamily: "var(--font-display)", color: "var(--color-cream)" }}
                        >
                            Lawn Care
                            <br />
                            &{" "}
                            <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                                Landscaping Services
                            </em>
                        </h2>
                    </Reveal>
                    <Reveal delay={0.2}><span className="gold-line mt-6 block" /></Reveal>
                    <Reveal delay={0.3}>
                        <p className="mt-6 text-base max-w-xl leading-relaxed" style={{ color: "rgba(245,240,232,0.6)" }}>
                            From weekly mowing and maintenance to full landscaping projects, mulch installation, and property cleanups — we handle residential and commercial outdoor services across St. Charles, MO.
                        </p>
                    </Reveal>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {SERVICES.map((service, i) => (
                        <Reveal key={service.category} delay={i * 0.12}>
                            <motion.div
                                whileHover={{ y: -6 }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                                className="group relative rounded overflow-hidden cursor-pointer h-full flex flex-col"
                                style={{
                                    background: "rgba(255,255,255,0.03)",
                                    border: "1px solid rgba(255,255,255,0.07)",
                                    transition: "border-color 0.3s",
                                }}
                                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.35)"; }}
                                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)"; }}
                            >
                                {/* Image */}
                                <div className="relative h-48 w-full overflow-hidden shrink-0">
                                    <Image
                                        src={`/images/${service.image}`}
                                        alt={service.category}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                    <div
                                        className="absolute inset-0"
                                        style={{ background: "linear-gradient(to bottom, rgba(10,24,18,0.05) 0%, rgba(10,24,18,0.20) 100%)" }}
                                    />
                                    <div
                                        className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded"
                                        style={{
                                            background: "rgba(13,40,24,0.88)",
                                            backdropFilter: "blur(8px)",
                                            border: "1px solid rgba(201,168,76,0.3)",
                                        }}
                                    >
                                        <span style={{ color: "var(--color-gold)" }}>{icons[service.icon]}</span>
                                        <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--color-gold)" }}>
                                            {service.category}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-7 flex flex-col flex-1">
                                    <ul className="space-y-2.5 mb-7 flex-1">
                                        {service.items.slice(0, 4).map((item) => (
                                            <li key={item.name} className="flex items-start gap-2.5 text-sm" style={{ color: "rgba(245,240,232,0.65)" }}>
                                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "var(--color-gold)" }} />
                                                {item.name}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link
                                        href="/services"
                                        className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase"
                                        style={{ color: "rgba(201,168,76,0.7)" }}
                                    >
                                        View All Services <ArrowRight size={14} />
                                    </Link>
                                </div>

                                <div
                                    className="absolute bottom-0 left-0 h-0.5 w-full"
                                    style={{ background: "linear-gradient(90deg, var(--color-gold), transparent)" }}
                                />
                            </motion.div>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={0.4}>
                    <div className="mt-12 text-center">
                        <Link href="/services" className="btn-outline inline-flex">
                            Explore Services <ArrowRight size={16} />
                        </Link>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}