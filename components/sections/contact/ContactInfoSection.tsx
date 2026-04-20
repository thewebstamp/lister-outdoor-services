"use client";

import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { SITE } from "@/lib/constants";
import Reveal from "@/components/ui/Reveal";
import { FaFacebook, FaInstagram } from "react-icons/fa";

const contactCards = [
    {
        icon: <Phone size={22} />,
        label: "Call or Text",
        primary: SITE.phone,
        sub: "Fastest way to reach Lister Outdoor Services",
        href: SITE.phoneHref,
    },
    {
        icon: <Mail size={22} />,
        label: "Email Us",
        primary: SITE.email,
        sub: "We typically respond within 24 hours",
        href: SITE.emailHref,
    },
    {
        icon: <MapPin size={22} />,
        label: "Service Area",
        primary: "St. Charles, MO",
        sub: "Serving surrounding Northwest Missouri areas",
        href: null,
    },
];

const hours = [
    { day: "Monday – Friday", time: "7:00 AM – 6:00 PM" },
    { day: "Saturday", time: "8:00 AM – 4:00 PM" },
    { day: "Sunday", time: "By Appointment" },
];

export default function ContactInfoSection() {
    return (
        <section
            className="relative py-24 overflow-hidden"
            style={{
                background:
                    "linear-gradient(160deg, var(--color-forest) 0%, #0a1812 100%)",
                borderTop: "1px solid rgba(201,168,76,0.12)",
            }}
        >
            <div
                className="absolute inset-0 opacity-[0.07] pointer-events-none"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(201,168,76,0.5) 60px, rgba(201,168,76,0.5) 61px), repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(201,168,76,0.5) 60px, rgba(201,168,76,0.5) 61px)",
                }}
            />

            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Contact cards */}
                    <div className="lg:col-span-2">
                        <Reveal>
                            <span
                                className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block"
                                style={{ color: "var(--color-gold)" }}
                            >
                                Get In Touch
                            </span>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <h2
                                className="text-4xl sm:text-5xl font-bold leading-tight mb-10"
                                style={{
                                    fontFamily: "var(--font-display)",
                                    color: "var(--color-cream)",
                                }}
                            >
                                Contact{" "}
                                <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                                    Lister Outdoor Services
                                </em>
                            </h2>
                        </Reveal>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
                            {contactCards.map((card, i) => (
                                <Reveal key={card.label} delay={i * 0.1}>
                                    <div
                                        className="group p-6 rounded h-full"
                                        style={{
                                            background: "rgba(255,255,255,0.03)",
                                            border: "1px solid rgba(255,255,255,0.07)",
                                            transition: "border-color 0.3s",
                                        }}
                                    >
                                        <div
                                            className="w-10 h-10 rounded flex items-center justify-center mb-4"
                                            style={{
                                                background: "rgba(201,168,76,0.1)",
                                                color: "var(--color-gold)",
                                                border: "1px solid rgba(201,168,76,0.2)",
                                            }}
                                        >
                                            {card.icon}
                                        </div>

                                        <p
                                            className="text-xs tracking-[0.12em] uppercase mb-2"
                                            style={{ color: "rgba(245,240,232,0.45)" }}
                                        >
                                            {card.label}
                                        </p>

                                        {card.href ? (
                                            <a
                                                href={card.href}
                                                className="text-sm font-semibold block mb-1 hover:underline"
                                                style={{ color: "var(--color-cream)" }}
                                            >
                                                {card.primary}
                                            </a>
                                        ) : (
                                            <p
                                                className="text-sm font-semibold mb-1"
                                                style={{ color: "var(--color-cream)" }}
                                            >
                                                {card.primary}
                                            </p>
                                        )}

                                        <p
                                            className="text-xs"
                                            style={{ color: "rgba(245,240,232,0.4)" }}
                                        >
                                            {card.sub}
                                        </p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>

                        {/* Social */}
                        <Reveal delay={0.35}>
                            <div
                                className="p-6 rounded"
                                style={{
                                    background: "rgba(255,255,255,0.03)",
                                    border: "1px solid rgba(255,255,255,0.07)",
                                }}
                            >
                                <p
                                    className="text-xs tracking-[0.12em] uppercase mb-4"
                                    style={{ color: "rgba(245,240,232,0.45)" }}
                                >
                                    Follow Lister Outdoor Services
                                </p>

                                <div className="flex flex-col lg:flex-row lg:gap-4">
                                    <a
                                        href={SITE.facebook}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-sm font-medium"
                                        style={{ color: "rgba(245,240,232,0.7)" }}
                                    >
                                        <FaFacebook size={18} />
                                        Lister Outdoor Services
                                    </a>

                                    {/* <span style={{ color: "rgba(255,255,255,0.15)" }}>·</span>

                                    <a
                                        href={SITE.instagram}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 text-sm font-medium"
                                        style={{ color: "rgba(245,240,232,0.7)" }}
                                    >
                                        <FaInstagram size={18} />
                                        @listeroutdoorservicesllc
                                    </a> */}
                                </div>
                            </div>
                        </Reveal>
                    </div>

                    {/* Hours + promo */}
                    <div className="space-y-6">

                        <Reveal delay={0.2} direction="right">
                            <div
                                className="p-7 rounded"
                                style={{
                                    background: "rgba(255,255,255,0.03)",
                                    border: "1px solid rgba(201,168,76,0.2)",
                                }}
                            >
                                <div className="flex items-center gap-2 mb-5">
                                    <Clock size={16} style={{ color: "var(--color-gold)" }} />
                                    <p
                                        className="text-xs font-semibold tracking-[0.12em] uppercase"
                                        style={{ color: "var(--color-gold)" }}
                                    >
                                        Business Hours
                                    </p>
                                </div>

                                <ul className="space-y-4">
                                    {hours.map((h) => (
                                        <li
                                            key={h.day}
                                            className="flex items-center justify-between gap-4"
                                            style={{
                                                borderBottom: "1px solid rgba(255,255,255,0.05)",
                                                paddingBottom: "12px",
                                            }}
                                        >
                                            <span
                                                className="text-sm"
                                                style={{ color: "rgba(245,240,232,0.6)" }}
                                            >
                                                {h.day}
                                            </span>
                                            <span
                                                className="text-sm font-medium"
                                                style={{ color: "var(--color-cream)" }}
                                            >
                                                {h.time}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <p
                                    className="mt-4 text-xs"
                                    style={{ color: "rgba(245,240,232,0.35)" }}
                                >
                                    * Seasonal scheduling may affect availability during peak months.
                                </p>
                            </div>
                        </Reveal>

                        <Reveal delay={0.3} direction="right">
                            <div
                                className="p-7 rounded relative overflow-hidden"
                                style={{
                                    background:
                                        "linear-gradient(135deg, rgba(201,168,76,0.12) 0%, rgba(201,168,76,0.04) 100%)",
                                    border: "1px solid rgba(201,168,76,0.3)",
                                }}
                            >
                                <p
                                    className="text-xs font-semibold tracking-[0.15em] uppercase mb-2"
                                    style={{ color: "var(--color-gold)" }}
                                >
                                    🌿 Seasonal Availability
                                </p>

                                <p
                                    className="text-sm leading-relaxed mb-4"
                                    style={{ color: "rgba(245,240,232,0.75)" }}
                                >
                                    Free estimates are available year-round. Spring and summer
                                    fill up quickly—contact us early to secure your spot.
                                </p>

                                <a
                                    href={SITE.phoneHref}
                                    className="text-sm font-semibold"
                                    style={{ color: "var(--color-gold)" }}
                                >
                                    Call or Text → {SITE.phone}
                                </a>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </div>
        </section>
    );
}