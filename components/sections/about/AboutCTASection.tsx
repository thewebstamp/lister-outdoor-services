"use client";

import { Phone, ArrowRight } from "lucide-react";
import { SITE } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

export default function AboutCTASection() {
    return (
        <section
            className="relative py-24 overflow-hidden"
            style={{
                background:
                    "linear-gradient(135deg, var(--color-forest) 0%, #0a1812 100%)",
                borderTop: "1px solid rgba(201,168,76,0.15)",
            }}
        >
            <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse 50% 80% at 50% 100%, var(--color-gold), transparent)",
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
                        Let&apos;s Get Your Property
                        <br />
                        <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                            Looking Its Best
                        </em>
                    </h2>
                </Reveal>

                <Reveal delay={0.1}>
                    <p
                        className="text-lg leading-relaxed mb-10"
                        style={{ color: "rgba(245,240,232,0.6)", fontWeight: 300 }}
                    >
                        Ready to improve your outdoor space? Contact Lister Outdoor Services
                        today for a free, no-pressure estimate. We&apos;ll come out, assess your
                        project, and give you a clear, honest price with no surprises.
                    </p>
                </Reveal>

                <Reveal delay={0.2}>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href={SITE.phoneHref} className="btn-gold justify-center">
                            <Phone size={16} />
                            Call {SITE.phone}
                        </a>
                        <a href="/contact" className="btn-outline justify-center">
                            Send a Message
                            <ArrowRight size={16} />
                        </a>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}