"use client";

import { MapPin, CheckCircle } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const cities = [
    "St. Charles",
    "St. Peters",
    "O'Fallon",
    "Wentzville",
    "St. Louis County",
    "Lincoln County",
    "Jefferson County",
    "And surrounding areas",
];

export default function ServiceAreaSection() {
    return (
        <section
            className="relative py-24 overflow-hidden"
            style={{ background: "var(--color-charcoal)" }}
        >
            <div
                className="absolute inset-0 opacity-[0.09] pointer-events-none"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(201,168,76,0.5) 60px, rgba(201,168,76,0.5) 61px), repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(201,168,76,0.5) 60px, rgba(201,168,76,0.5) 61px)",
                }}
            />

            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left */}
                    <div>
                        <Reveal>
                            <span
                                className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block"
                                style={{ color: "var(--color-gold)" }}
                            >
                                Service Area
                            </span>
                        </Reveal>
                        <Reveal delay={0.1}>
                            <h2
                                className="text-4xl sm:text-5xl font-bold leading-tight mb-4"
                                style={{
                                    fontFamily: "var(--font-display)",
                                    color: "var(--color-cream)",
                                }}
                            >
                                Proudly Serving{" "}
                                <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                                    St. Charles, MO
                                </em>
                            </h2>
                        </Reveal>
                        <Reveal delay={0.15}>
                            <span className="gold-line mb-8 block" />
                        </Reveal>
                        <Reveal delay={0.2}>
                            <p
                                className="text-base leading-relaxed mb-10"
                                style={{ color: "rgba(245,240,232,0.6)" }}
                            >
                                Based in St. Charles, Missouri — we provide residential and commercial lawn care and landscaping services across the surrounding counties. If you&apos;re unsure whether you&apos;re in our service area, just call or text us.
                            </p>
                        </Reveal>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {cities.map((city, i) => (
                                <Reveal key={city} delay={i * 0.06 + 0.25}>
                                    <div
                                        className="flex items-center gap-3 text-sm"
                                        style={{ color: "rgba(245,240,232,0.75)" }}
                                    >
                                        <CheckCircle
                                            size={15}
                                            style={{ color: "var(--color-gold)", flexShrink: 0 }}
                                        />
                                        {city}
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>

                    {/* Right: Map placeholder card */}
                    <Reveal delay={0.3} direction="right">
                        <div
                            className="relative rounded overflow-hidden"
                            style={{
                                border: "1px solid rgba(201,168,76,0.2)",
                                background: "var(--color-forest)",
                                minHeight: "380px",
                            }}
                        >
                            {/* Stylized map visual */}
                            <div className="absolute inset-0 flex items-center justify-center flex-col gap-4 p-10">
                                <div
                                    className="w-20 h-20 rounded-full flex items-center justify-center"
                                    style={{
                                        background: "rgba(201,168,76,0.15)",
                                        border: "1px solid rgba(201,168,76,0.3)",
                                    }}
                                >
                                    <MapPin size={36} style={{ color: "var(--color-gold)" }} />
                                </div>
                                <div className="text-center">
                                    <p
                                        className="text-xl font-bold mb-1"
                                        style={{
                                            fontFamily: "var(--font-display)",
                                            color: "var(--color-cream)",
                                        }}
                                    >
                                        St. Charles, MO
                                    </p>
                                    <p
                                        className="text-sm"
                                        style={{ color: "rgba(245,240,232,0.5)" }}
                                    >
                                        Our home base
                                    </p>
                                </div>
                                <div
                                    className="mt-4 text-center px-6 py-4 rounded"
                                    style={{
                                        background: "rgba(255,255,255,0.04)",
                                        border: "1px solid rgba(255,255,255,0.07)",
                                    }}
                                >
                                    <p
                                        className="text-xs tracking-[0.12em] uppercase mb-2"
                                        style={{ color: "var(--color-gold)" }}
                                    >
                                        Not sure if we cover you?
                                    </p>
                                    <a
                                        href="tel:6363286381"
                                        className="text-sm font-semibold"
                                        style={{ color: "var(--color-cream)" }}
                                    >
                                        Call or text us →
                                    </a>
                                </div>
                            </div>

                            {/* Decorative ring */}
                            <div
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-75 h-75 rounded-full border opacity-10 pointer-events-none"
                                style={{ borderColor: "var(--color-gold)" }}
                            />
                            <div
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-50 h-50 rounded-full border opacity-10 pointer-events-none"
                                style={{ borderColor: "var(--color-gold)" }}
                            />
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}