"use client";

import { Phone, Mail, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

const faqs = [
    {
        q: "Do you offer free estimates?",
        a: "Yes — always. We’ll come to your property, assess the job, and give you a clear, honest quote with no pressure.",
    },
    {
        q: "How soon can you start?",
        a: "It depends on the season and our current schedule. Call or text us for the most accurate availability and scheduling.",
    },
    {
        q: "Do you handle both small and large jobs?",
        a: "Absolutely. We handle everything from routine lawn mowing to full landscaping projects and property cleanups.",
    },
    {
        q: "What areas do you serve?",
        a: "We are based in St. Charles, MO and serve surrounding areas including St. Ann, Florissant, and nearby communities.",
    },
];

export default function ServicesCTASection() {
    return (
        <>
            {/* FAQ Section */}
            <section
                className="relative py-24 overflow-hidden"
                style={{ background: "var(--color-forest)" }}
            >
                <div
                    className="absolute inset-0 opacity-[0.09] pointer-events-none"
                    style={{
                        backgroundImage:
                            "repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(201,168,76,0.5) 60px, rgba(201,168,76,0.5) 61px), repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(201,168,76,0.5) 60px, rgba(201,168,76,0.5) 61px)",
                    }}
                />

                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        <div>
                            <Reveal>
                                <span
                                    className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block"
                                    style={{ color: "var(--color-gold)" }}
                                >
                                    Common Questions
                                </span>
                            </Reveal>
                            <Reveal delay={0.1}>
                                <h2
                                    className="text-4xl sm:text-5xl font-bold leading-tight"
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        color: "var(--color-cream)",
                                    }}
                                >
                                    Answers Before
                                    <br />
                                    <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                                        You Even Ask
                                    </em>
                                </h2>
                            </Reveal>
                            <Reveal delay={0.15}>
                                <span className="gold-line mt-6 mb-8 block" />
                            </Reveal>
                            <Reveal delay={0.2}>
                                <p
                                    className="text-base leading-relaxed"
                                    style={{ color: "rgba(245,240,232,0.6)", fontWeight: 300 }}
                                >
                                    Still have questions? Give us a call — we’re happy to talk
                                    through your project before you commit.
                                </p>
                            </Reveal>
                        </div>

                        <div className="space-y-4">
                            {faqs.map((faq, i) => (
                                <Reveal key={faq.q} delay={i * 0.1 + 0.2}>
                                    <div
                                        className="p-6 rounded"
                                        style={{
                                            background: "rgba(255,255,255,0.04)",
                                            border: "1px solid rgba(255,255,255,0.07)",
                                        }}
                                    >
                                        <h3
                                            className="text-base font-semibold mb-2"
                                            style={{ color: "var(--color-cream)" }}
                                        >
                                            {faq.q}
                                        </h3>
                                        <p
                                            className="text-sm leading-relaxed"
                                            style={{ color: "rgba(245,240,232,0.55)" }}
                                        >
                                            {faq.a}
                                        </p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section
                className="relative py-24 overflow-hidden"
                style={{
                    background:
                        "linear-gradient(135deg, var(--color-charcoal) 0%, var(--color-forest) 100%)",
                    borderTop: "1px solid rgba(201,168,76,0.2)",
                }}
            >
                <div
                    className="absolute inset-0 opacity-10 pointer-events-none"
                    style={{
                        background:
                            "radial-gradient(ellipse 60% 60% at 50% 50%, var(--color-gold), transparent)",
                    }}
                />

                <div className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center">
                    <Reveal>
                        <h2
                            className="text-4xl sm:text-5xl font-bold mb-6"
                            style={{
                                fontFamily: "var(--font-display)",
                                color: "var(--color-cream)",
                            }}
                        >
                            Ready to Get{" "}
                            <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                                Started?
                            </em>
                        </h2>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <p
                            className="text-lg leading-relaxed mb-10"
                            style={{ color: "rgba(245,240,232,0.6)", fontWeight: 300 }}
                        >
                            Call, text, or message us online. We’ll respond quickly and get your free estimate scheduled.
                        </p>
                    </Reveal>

                    <Reveal delay={0.2}>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href={SITE.phoneHref} className="btn-gold justify-center">
                                <Phone size={16} />
                                {SITE.phone}
                            </a>
                            <a href="/contact" className="btn-outline justify-center">
                                Contact Us Online
                                <ArrowRight size={16} />
                            </a>
                        </div>
                    </Reveal>

                    <Reveal delay={0.3}>
                        <a
                            href={SITE.emailHref}
                            className="mt-6 flex items-center justify-center gap-2 text-sm"
                            style={{ color: "rgba(245,240,232,0.4)" }}
                        >
                            <Mail size={14} />
                            {SITE.email}
                        </a>
                    </Reveal>
                </div>
            </section>
        </>
    );
}