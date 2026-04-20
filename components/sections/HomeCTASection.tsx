"use client";

import { Phone, Mail } from "lucide-react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { SITE } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";

export default function HomeCTASection() {
    return (
        <section
            className="relative py-28 overflow-hidden"
            style={{
                background:
                    "linear-gradient(160deg, var(--color-forest) 0%, #0a1812 100%)",
            }}
        >
            {/* Gold corner accents */}
            <div
                className="absolute top-0 left-0 w-64 h-64 opacity-20 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse at top left, var(--color-gold), transparent 70%)",
                }}
            />
            <div
                className="absolute bottom-0 right-0 w-64 h-64 opacity-20 pointer-events-none"
                style={{
                    background:
                        "radial-gradient(ellipse at bottom right, var(--color-gold), transparent 70%)",
                }}
            />

            {/* Gold border lines */}
            <div
                className="absolute top-0 left-0 right-0 h-px opacity-30"
                style={{
                    background:
                        "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
                }}
            />

            <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
                <Reveal>
                    <span
                        className="text-xs font-semibold tracking-[0.2em] uppercase mb-6 block"
                        style={{ color: "var(--color-gold)" }}
                    >
                        Ready to Get Started?
                    </span>
                </Reveal>

                <Reveal delay={0.1}>
                    <h2
                        className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6"
                        style={{
                            fontFamily: "var(--font-display)",
                            color: "var(--color-cream)",
                        }}
                    >
                        Let&apos;s Take Care Of{" "}
                        <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                            Your Property
                        </em>
                    </h2>
                </Reveal>

                <Reveal delay={0.2}>
                    <p
                        className="text-lg leading-relaxed mb-12 max-w-lg mx-auto"
                        style={{ color: "rgba(245,240,232,0.6)", fontWeight: 300 }}
                    >
                        From weekly mowing to full landscaping projects and property cleanups — reach out today to get on the schedule with Lister Outdoor Services.
                    </p>
                </Reveal>

                <Reveal delay={0.3}>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                        <a href={SITE.phoneHref} className="btn-gold justify-center">
                            <Phone size={16} />
                            Call or Text: {SITE.phone}
                        </a>
                        <a href={SITE.emailHref} className="btn-outline justify-center">
                            <Mail size={16} />
                            Email Us
                        </a>
                    </div>
                </Reveal>

                <Reveal delay={0.4}>
                    <div
                        className="flex items-center justify-center gap-6 pt-8"
                        style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
                    >
                        <a
                            href={SITE.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm transition-colors duration-200"
                            style={{ color: "rgba(245,240,232,0.5)" }}
                            onMouseEnter={(e) =>
                            ((e.currentTarget as HTMLElement).style.color =
                                "var(--color-gold)")
                            }
                            onMouseLeave={(e) =>
                            ((e.currentTarget as HTMLElement).style.color =
                                "rgba(245,240,232,0.5)")
                            }
                        >
                            <FaFacebook size={16} />
                            Facebook
                        </a>
                        {/* <span style={{ color: "rgba(255,255,255,0.15)" }}>·</span>
                        <a
                            href={SITE.instagram}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-sm transition-colors duration-200"
                            style={{ color: "rgba(245,240,232,0.5)" }}
                            onMouseEnter={(e) =>
                            ((e.currentTarget as HTMLElement).style.color =
                                "var(--color-gold)")
                            }
                            onMouseLeave={(e) =>
                            ((e.currentTarget as HTMLElement).style.color =
                                "rgba(245,240,232,0.5)")
                            }
                        >
                            <FaInstagram size={16} />
                            @listeroutdoorservices
                        </a> */}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}