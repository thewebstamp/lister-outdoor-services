"use client";

import Image from "next/image";
import { SITE } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";

const milestones = [
    { value: 10, suffix: "+", label: "Years of Experience" },
    { value: 500, suffix: "+", label: "Properties Served" },
    { value: 3, suffix: "+", label: "Core Service Areas" },
    { value: 100, suffix: "%", label: "Locally Owned" },
];

export default function AboutStorySection() {
    return (
        <section
            className="relative py-28 overflow-hidden"
            style={{ background: "var(--color-charcoal)" }}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                    {/* Image */}
                    <Reveal direction="left">
                        <div className="relative">
                            {/* Main image */}
                            <div
                                className="relative w-full h-58 md:h-105 rounded overflow-hidden"
                                style={{ border: "1px solid rgba(201,168,76,0.2)" }}
                            >
                                <Image
                                    src="/images/project1.jpg"
                                    alt="Lister Outdoor Services crew and owner"
                                    fill
                                    className="object-cover"
                                />
                                <div
                                    className="absolute inset-0"
                                    style={{
                                        background:
                                            "linear-gradient(135deg, rgba(13,40,24,0.25) 0%, transparent 60%)",
                                    }}
                                />
                            </div>

                            {/* Floating stat card */}
                            <div
                                className="absolute -bottom-6 -right-6 p-3 md:p-6 rounded"
                                style={{
                                    background: "var(--color-forest-mid)",
                                    border: "1px solid rgba(201,168,76,0.3)",
                                    minWidth: "180px",
                                }}
                            >
                                <p
                                    className="text-2xl md:text-4xl font-bold mb-1"
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        color: "var(--color-gold)",
                                    }}
                                >
                                    <AnimatedCounter value={10} suffix="+" />
                                </p>
                                <p
                                    className="text-[10px] md:text-xs tracking-[0.12em] uppercase"
                                    style={{ color: "rgba(245,240,232,0.55)" }}
                                >
                                    Years Serving
                                    <br />
                                    Northwest Alabama
                                </p>
                            </div>

                            {/* Gold corner accent */}
                            <div
                                className="absolute -top-3 -left-3 w-12 h-12 pointer-events-none"
                                style={{
                                    border: "2px solid var(--color-gold)",
                                    borderRight: "none",
                                    borderBottom: "none",
                                    opacity: 0.5,
                                }}
                            />
                        </div>
                    </Reveal>

                    {/* Text */}
                    <div>
                        <Reveal>
                            <span
                                className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block"
                                style={{ color: "var(--color-gold)" }}
                            >
                                Who We Are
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
                                Northwest Alabama’s{" "}
                                <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                                    Outdoor Professionals
                                </em>
                            </h2>
                        </Reveal>

                        <Reveal delay={0.15}>
                            <span className="gold-line mb-8 block" />
                        </Reveal>

                        <Reveal delay={0.2}>
                            <p
                                className="text-base leading-relaxed mb-5"
                                style={{ color: "rgba(245,240,232,0.7)", fontWeight: 300 }}
                            >
                                Lister Outdoor Services was built on a simple principle:
                                show up, do the work right, and treat every property with care.
                                That approach has earned the trust of homeowners and property
                                owners across Northwest Alabama who value dependable, quality service.
                            </p>
                        </Reveal>

                        <Reveal delay={0.25}>
                            <p
                                className="text-base leading-relaxed mb-5"
                                style={{ color: "rgba(245,240,232,0.7)", fontWeight: 300 }}
                            >
                                We’re based in{" "}
                                <strong style={{ color: "var(--color-cream)", fontWeight: 500 }}>
                                    Northwest Alabama
                                </strong>{" "}
                                — not a franchise or out-of-town contractor network. When you contact
                                us, you’re speaking directly with the team that will actually handle
                                your project from start to finish. That accountability matters to us.
                            </p>
                        </Reveal>

                        <Reveal delay={0.3}>
                            <p
                                className="text-base leading-relaxed mb-10"
                                style={{ color: "rgba(245,240,232,0.7)", fontWeight: 300 }}
                            >
                                From lawn maintenance and landscaping to grading, drainage, and
                                outdoor improvements — we bring the right equipment and experience
                                to get the job done efficiently and correctly the first time.
                            </p>
                        </Reveal>

                        <Reveal delay={0.35}>
                            <a href={SITE.phoneHref} className="btn-gold inline-flex">
                                Talk to Us Today
                            </a>
                        </Reveal>
                    </div>
                </div>

                {/* Stats row */}
                <div
                    className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-24 pt-12"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
                >
                    {milestones.map((m, i) => (
                        <Reveal key={m.label} delay={i * 0.1}>
                            <div className="text-center">
                                <p
                                    className="text-4xl font-bold mb-2"
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        color: "var(--color-gold)",
                                    }}
                                >
                                    <AnimatedCounter value={m.value} suffix={m.suffix} />
                                </p>
                                <p
                                    className="text-xs tracking-[0.12em] uppercase"
                                    style={{ color: "rgba(245,240,232,0.45)" }}
                                >
                                    {m.label}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}