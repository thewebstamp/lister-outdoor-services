"use client";

import Image from "next/image";
import { REVIEWS } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";
import { Star } from "lucide-react";

export default function ReviewsSection() {
    return (
        <section className="relative py-28 overflow-hidden">
            {/* Background image */}
            <div className="absolute inset-0">
                <Image
                    src="/images/rcover.jpg"
                    alt="Completed landscaping project"
                    fill
                    className="object-cover object-center"
                />
                {/* Heavy dark overlay so text stays readable */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(135deg, rgba(10,24,18,0.91) 0%, rgba(13,40,24,0.85) 50%, rgba(10,24,18,0.90) 100%)",
                    }}
                />
                {/* Subtle gold tint at center */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)",
                    }}
                />
            </div>

            {/* Top/bottom gold border lines */}
            <div
                className="absolute top-0 left-0 right-0 h-px opacity-30"
                style={{ background: "linear-gradient(90deg, transparent, var(--color-gold), transparent)" }}
            />
            <div
                className="absolute bottom-0 left-0 right-0 h-px opacity-30"
                style={{ background: "linear-gradient(90deg, transparent, var(--color-gold), transparent)" }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <Reveal>
                        <span
                            className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block"
                            style={{ color: "var(--color-gold)" }}
                        >
                            Testimonials
                        </span>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <h2
                            className="text-4xl sm:text-5xl font-bold mb-6"
                            style={{ fontFamily: "var(--font-display)", color: "var(--color-cream)" }}
                        >
                            What Our Customers Say
                        </h2>
                    </Reveal>
                    <Reveal delay={0.15}>
                        <span className="gold-line-center block" />
                    </Reveal>
                </div>

                {/* Reviews grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {REVIEWS.map((review, i) => (
                        <Reveal key={review.name} delay={i * 0.1}>
                            <div
                                className="p-8 rounded h-full relative overflow-hidden group"
                                style={{
                                    background: "rgba(10,24,18,0.75)",
                                    backdropFilter: "blur(16px)",
                                    border: "1px solid rgba(255,255,255,0.08)",
                                    transition: "border-color 0.3s",
                                }}
                                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(201,168,76,0.3)"; }}
                                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)"; }}
                            >
                                {/* Big quote mark */}
                                <div
                                    className="absolute top-4 right-6 text-6xl font-black opacity-10 leading-none select-none"
                                    style={{ fontFamily: "var(--font-display)", color: "var(--color-gold)" }}
                                >
                                    &quot;
                                </div>

                                {/* Stars */}
                                <div className="flex gap-1 mb-4">
                                    {Array.from({ length: review.rating }).map((_, j) => (
                                        <Star key={j} size={14} fill="currentColor" style={{ color: "var(--color-gold)" }} />
                                    ))}
                                </div>

                                <p className="text-sm leading-relaxed mb-6 relative z-10" style={{ color: "rgba(245,240,232,0.8)" }}>
                                    &ldquo;{review.text}&rdquo;
                                </p>

                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                                        style={{ background: "var(--color-forest-light)", color: "var(--color-gold)", border: "1px solid rgba(201,168,76,0.3)" }}
                                    >
                                        {review.name[0]}
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold" style={{ color: "var(--color-cream)" }}>{review.name}</p>
                                        <p className="text-xs" style={{ color: "rgba(245,240,232,0.4)" }}>{review.location}</p>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}