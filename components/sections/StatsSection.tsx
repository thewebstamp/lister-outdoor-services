"use client";

import { STATS } from "@/lib/constants";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Reveal from "@/components/ui/Reveal";

export default function StatsSection() {
    return (
        <section
            className="relative py-16 overflow-hidden"
            style={{
                background:
                    "linear-gradient(135deg, var(--color-forest-mid) 0%, var(--color-forest) 100%)",
                borderTop: "1px solid rgba(201,168,76,0.15)",
                borderBottom: "1px solid rgba(201,168,76,0.15)",
            }}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/10">
                    {STATS.map((stat, i) => (
                        <Reveal key={stat.label} delay={i * 0.1} direction="up">
                            <div className="flex flex-col items-center text-center px-6 py-4">
                                <div
                                    className="text-4xl sm:text-5xl font-bold mb-2"
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        color: "var(--color-gold)",
                                    }}
                                >
                                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                                </div>
                                <p
                                    className="text-xs tracking-[0.12em] uppercase"
                                    style={{ color: "rgba(245,240,232,0.55)" }}
                                >
                                    {stat.label}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}