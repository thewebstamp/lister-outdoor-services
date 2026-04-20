"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Leaf, Shovel, Hammer, Phone } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { SITE } from "@/lib/constants";

const categories = [
    {
        id: "lawn-landscape",
        icon: <Leaf size={22} />,
        label: "Lawn & Landscape",
        headline: "Clean Lawns. Better Curb Appeal.",
        description:
            "From consistent mowing to full landscape upkeep — we help homeowners in St. Charles keep their properties clean, healthy, and well-maintained year-round.",
        services: [
            {
                name: "Lawn Maintenance & Mowing",
                description:
                    "Reliable scheduled mowing with clean edging, trimming, and full blow-off after every visit. We focus on consistency, detail, and a clean finish every time.",
                highlights: [
                    "Weekly & bi-weekly mowing",
                    "Edging, trimming & cleanup included",
                    "Consistent, reliable service routes",
                ],
            },
            {
                name: "Landscaping & Bed Maintenance",
                description:
                    "Refresh your outdoor space with mulch, rock, and clean landscape bed maintenance designed to improve curb appeal and keep everything looking sharp.",
                highlights: [
                    "Mulch & rock installation",
                    "Bed cleanups & reshaping",
                    "Seasonal refreshes",
                ],
            },
            {
                name: "Lawn Health Services",
                description:
                    "Improve the strength and appearance of your lawn with aeration and overseeding services designed for Missouri soil and seasons.",
                highlights: [
                    "Core aeration",
                    "Overseeding support",
                    "Lawn thickening & recovery",
                ],
            },
            {
                name: "Bush Trimming & Cleanups",
                description:
                    "We handle overgrowth, seasonal debris, and general yard cleanup to keep your property neat, controlled, and presentable.",
                highlights: [
                    "Bush trimming & shaping",
                    "Leaf & debris removal",
                    "Seasonal property cleanups",
                ],
            },
        ],
        image: "/images/lawn.jpg",
        imageAlt: "Professional lawn care in St. Charles Missouri",
        accent: "var(--color-sage)",
    },
    {
        id: "land-dirt-work",
        icon: <Shovel size={22} />,
        label: "Land & Grading",
        headline: "Level Ground. Better Drainage.",
        description:
            "We provide grading and yard correction services that improve drainage, fix uneven ground, and help protect your property long-term.",
        services: [
            {
                name: "Grading & Leveling",
                description:
                    "Fix uneven yards, low spots, and drainage issues with professional grading that improves both function and appearance.",
                highlights: [
                    "Yard leveling",
                    "Drainage correction",
                    "Surface smoothing",
                ],
            },
            {
                name: "Erosion & Water Control",
                description:
                    "Help protect your property from water damage and soil washouts with proper grading and runoff management solutions.",
                highlights: [
                    "Runoff correction",
                    "Soil stabilization",
                    "Drainage improvement",
                ],
            },
            {
                name: "Lawn Restoration Prep",
                description:
                    "Prepare damaged or neglected lawns for recovery with soil correction and surface prep for seeding or recovery.",
                highlights: [
                    "Soil correction",
                    "Re-seeding prep",
                    "Lawn recovery support",
                ],
            },
        ],
        image: "/images/outdoor.jpg",
        imageAlt: "Land grading and yard leveling in Missouri",
        accent: "var(--color-gold)",
    },
    {
        id: "additional-services",
        icon: <Hammer size={22} />,
        label: "Additional Services",
        headline: "Complete Property Care",
        description:
            "Beyond mowing and landscaping — we provide trimming, cleanup, and exterior maintenance services to keep your entire property in shape.",
        services: [
            {
                name: "Bush & Small Tree Trimming",
                description:
                    "Keep shrubs and small trees neat, healthy, and properly shaped with regular trimming and maintenance.",
                highlights: [
                    "Bush shaping",
                    "Overgrowth control",
                    "Clean property appearance",
                ],
            },
            {
                name: "Gutter Cleaning",
                description:
                    "Prevent water damage and maintain proper drainage with routine gutter cleaning and debris removal.",
                highlights: [
                    "Debris removal",
                    "Water flow protection",
                    "Seasonal maintenance",
                ],
            },
            {
                name: "Yard Debris Removal",
                description:
                    "Quick removal of yard waste, leaves, and outdoor clutter to keep your property clean and presentable.",
                highlights: [
                    "Yard waste cleanup",
                    "Debris hauling",
                    "Property cleanup support",
                ],
            },
        ],
        image: "/images/tree.jpg",
        imageAlt: "Property maintenance and cleanup services",
        accent: "var(--color-gold-dim)",
    },
];

export default function ServicesCategoriesSection() {
    return (
        <section
            className="relative overflow-hidden"
            style={{ background: "var(--color-charcoal)" }}
        >
            {/* Quick-nav anchor strip */}
            <div
                className="sticky top-20 z-30 hidden lg:block"
                style={{
                    background: "rgba(13,40,24,0.95)",
                    borderBottom: "1px solid rgba(201,168,76,0.15)",
                    backdropFilter: "blur(12px)",
                }}
            >
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex gap-8 h-12 items-center">
                        {categories.map((cat) => (
                            <a
                                key={cat.id}
                                href={`#${cat.id}`}
                                className="text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-200 flex items-center gap-2"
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
                                {cat.label}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            {categories.map((category, catIndex) => (
                <div
                    key={category.id}
                    id={category.id}
                    className="relative py-28"
                    style={{
                        background:
                            catIndex % 2 === 0
                                ? "var(--color-charcoal)"
                                : "var(--color-forest)",
                        borderTop: "1px solid rgba(255,255,255,0.04)",
                    }}
                >
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        {/* Category header */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
                            {/* Text side — alternates */}
                            <div className={catIndex % 2 === 1 ? "lg:order-2" : ""}>
                                <Reveal>
                                    <div
                                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded mb-6"
                                        style={{
                                            background: "rgba(201,168,76,0.1)",
                                            border: "1px solid rgba(201,168,76,0.25)",
                                            color: "var(--color-gold)",
                                        }}
                                    >
                                        {category.icon}
                                        <span
                                            className="text-xs font-semibold tracking-[0.15em] uppercase"
                                        >
                                            {category.label}
                                        </span>
                                    </div>
                                </Reveal>

                                <Reveal delay={0.1}>
                                    <h2
                                        className="text-4xl sm:text-5xl font-bold leading-tight mb-4"
                                        style={{
                                            fontFamily: "var(--font-display)",
                                            color: "var(--color-cream)",
                                        }}
                                    >
                                        {category.headline}
                                    </h2>
                                </Reveal>

                                <Reveal delay={0.15}>
                                    <span className="gold-line mb-6 block" />
                                </Reveal>

                                <Reveal delay={0.2}>
                                    <p
                                        className="text-base leading-relaxed mb-8"
                                        style={{ color: "rgba(245,240,232,0.65)", fontWeight: 300 }}
                                    >
                                        {category.description}
                                    </p>
                                </Reveal>

                                <Reveal delay={0.25}>
                                    <a href={SITE.phoneHref} className="btn-gold inline-flex">
                                        <Phone size={15} />
                                        Get a Free Quote
                                    </a>
                                </Reveal>
                            </div>

                            {/* Image side */}
                            <Reveal delay={0.2} direction={catIndex % 2 === 0 ? "right" : "left"}>
                                <div
                                    className={`relative h-72 sm:h-96 rounded overflow-hidden ${catIndex % 2 === 1 ? "lg:order-1" : ""}`}
                                    style={{ border: "1px solid rgba(201,168,76,0.15)" }}
                                >
                                    <Image
                                        src={category.image}
                                        alt={category.imageAlt}
                                        fill
                                        className="object-cover"
                                    />
                                    <div
                                        className="absolute inset-0"
                                        style={{
                                            background:
                                                "linear-gradient(135deg, rgba(13,40,24,0.3) 0%, transparent 60%)",
                                        }}
                                    />
                                    {/* Gold corner accent */}
                                    <div
                                        className="absolute top-0 left-0 w-16 h-16"
                                        style={{
                                            background:
                                                "linear-gradient(135deg, rgba(201,168,76,0.3) 0%, transparent 60%)",
                                        }}
                                    />
                                </div>
                            </Reveal>
                        </div>

                        {/* Individual service cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
                            {category.services.map((service, i) => (
                                <Reveal key={service.name} delay={i * 0.1}>
                                    <motion.div
                                        whileHover={{ y: -4 }}
                                        transition={{ duration: 0.25 }}
                                        className="group p-7 rounded h-full relative overflow-hidden"
                                        style={{
                                            background:
                                                catIndex % 2 === 0
                                                    ? "rgba(255,255,255,0.03)"
                                                    : "rgba(0,0,0,0.2)",
                                            border: "1px solid rgba(255,255,255,0.07)",
                                            transition: "border-color 0.3s",
                                            cursor: "default",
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
                                        {/* Gold left border on hover */}
                                        <div
                                            className="absolute left-0 top-0 bottom-0 w-0.5 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"
                                            style={{ background: "var(--color-gold)" }}
                                        />

                                        <h3
                                            className="text-lg font-bold mb-3 leading-snug"
                                            style={{
                                                fontFamily: "var(--font-display)",
                                                color: "var(--color-cream)",
                                            }}
                                        >
                                            {service.name}
                                        </h3>

                                        <p
                                            className="text-sm leading-relaxed mb-5"
                                            style={{ color: "rgba(245,240,232,0.6)" }}
                                        >
                                            {service.description}
                                        </p>

                                        <ul className="space-y-1.5">
                                            {service.highlights.map((h) => (
                                                <li
                                                    key={h}
                                                    className="flex items-center gap-2 text-xs"
                                                    style={{ color: "rgba(245,240,232,0.5)" }}
                                                >
                                                    <span
                                                        className="w-1 h-1 rounded-full shrink-0"
                                                        style={{ background: "var(--color-gold)" }}
                                                    />
                                                    {h}
                                                </li>
                                            ))}
                                        </ul>
                                    </motion.div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </section>
    );
}