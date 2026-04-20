'use client'

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { FaFacebook, FaInstagram } from 'react-icons/fa';
import { SITE, NAV_LINKS, SERVICES } from "@/lib/constants";
import Image from "next/image";

export default function Footer() {
    return (
        <footer
            className="relative overflow-hidden"
            style={{ background: "var(--color-forest)", borderTop: "1px solid rgba(201,168,76,0.2)" }}
        >
            {/* Decorative gradient */}
            <div
                className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
                style={{ background: "var(--color-gold)" }}
            />

            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <div className="mb-6 flex items-center gap-3">

                            {/* Logo Image */}
                            <div className="relative w-13 h-13">
                                <Image
                                    src="/images/llogo.png"
                                    alt="Lister Outdoor Services Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>

                            {/* Text */}
                            <div>
                                <h3
                                    className="text-2xl font-bold"
                                    style={{ fontFamily: "var(--font-display)", color: "var(--color-cream)" }}
                                >
                                    Lister Outdoor Services
                                </h3>
                                <p
                                    className="text-xs tracking-[0.25em] uppercase mt-1"
                                    style={{ color: "var(--color-gold)" }}
                                >
                                    Lawn Care & Landscaping
                                </p>
                            </div>

                        </div>
                        <p
                            className="text-sm leading-relaxed mb-6"
                            style={{ color: "rgba(245,240,232,0.6)" }}
                        >
                            Locally owned and serving St. Charles, MO and surrounding areas with reliable,
                            professional lawn care and landscaping services.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href={SITE.facebook}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded flex items-center justify-center transition-colors duration-200"
                                style={{
                                    background: "rgba(255,255,255,0.06)",
                                    color: "var(--color-gold)",
                                    border: "1px solid rgba(201,168,76,0.2)",
                                }}
                            >
                                <FaFacebook size={16} />
                            </a>
                            {/* <a
                                href={SITE.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded flex items-center justify-center transition-colors duration-200"
                                style={{
                                    background: "rgba(255,255,255,0.06)",
                                    color: "var(--color-gold)",
                                    border: "1px solid rgba(201,168,76,0.2)",
                                }}
                            >
                                <FaInstagram size={16} />
                            </a> */}
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h4
                            className="text-xs font-semibold tracking-[0.15em] uppercase mb-6"
                            style={{ color: "var(--color-gold)" }}
                        >
                            Services
                        </h4>
                        <ul className="space-y-3">
                            {SERVICES.map((cat) => (
                                <li key={cat.category}>
                                    <Link
                                        href="/services"
                                        className="text-sm transition-colors duration-200"
                                        style={{ color: "rgba(245,240,232,0.6)" }}
                                        onMouseEnter={(e) =>
                                            ((e.target as HTMLElement).style.color = "var(--color-cream)")
                                        }
                                        onMouseLeave={(e) =>
                                            ((e.target as HTMLElement).style.color = "rgba(245,240,232,0.6)")
                                        }
                                    >
                                        {cat.category}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link
                                    href="/services"
                                    className="text-sm transition-colors duration-200"
                                    style={{ color: "rgba(245,240,232,0.6)" }}
                                    onMouseEnter={(e) =>
                                        ((e.target as HTMLElement).style.color = "var(--color-cream)")
                                    }
                                    onMouseLeave={(e) =>
                                        ((e.target as HTMLElement).style.color = "rgba(245,240,232,0.6)")
                                    }
                                >
                                    Junk Hauling
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4
                            className="text-xs font-semibold tracking-[0.15em] uppercase mb-6"
                            style={{ color: "var(--color-gold)" }}
                        >
                            Company
                        </h4>
                        <ul className="space-y-3">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm transition-colors duration-200"
                                        style={{ color: "rgba(245,240,232,0.6)" }}
                                        onMouseEnter={(e) =>
                                            ((e.target as HTMLElement).style.color = "var(--color-cream)")
                                        }
                                        onMouseLeave={(e) =>
                                            ((e.target as HTMLElement).style.color = "rgba(245,240,232,0.6)")
                                        }
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link
                                    href="/"
                                    className="text-sm transition-colors duration-200"
                                    style={{ color: "rgba(245,240,232,0.6)" }}
                                    onMouseEnter={(e) =>
                                        ((e.target as HTMLElement).style.color = "var(--color-cream)")
                                    }
                                    onMouseLeave={(e) =>
                                        ((e.target as HTMLElement).style.color = "rgba(245,240,232,0.6)")
                                    }
                                >
                                    Home
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4
                            className="text-xs font-semibold tracking-[0.15em] uppercase mb-6"
                            style={{ color: "var(--color-gold)" }}
                        >
                            Contact
                        </h4>
                        <ul className="space-y-4">
                            <li>
                                <a
                                    href={SITE.phoneHref}
                                    className="flex items-start gap-3 text-sm group"
                                    style={{ color: "rgba(245,240,232,0.6)" }}
                                >
                                    <Phone
                                        size={15}
                                        className="mt-0.5 shrink-0"
                                        style={{ color: "var(--color-gold)" }}
                                    />
                                    <span className="group-hover:text-white transition-colors">
                                        {SITE.phone}
                                    </span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={SITE.emailHref}
                                    className="flex items-start gap-3 text-sm group"
                                    style={{ color: "rgba(245,240,232,0.6)" }}
                                >
                                    <Mail
                                        size={15}
                                        className="mt-0.5 shrink-0"
                                        style={{ color: "var(--color-gold)" }}
                                    />
                                    <span className="group-hover:text-white transition-colors break-all">
                                        {SITE.email}
                                    </span>
                                </a>
                            </li>
                            <li>
                                <div
                                    className="flex items-start gap-3 text-sm"
                                    style={{ color: "rgba(245,240,232,0.6)" }}
                                >
                                    <MapPin
                                        size={15}
                                        className="mt-0.5 shrink-0"
                                        style={{ color: "var(--color-gold)" }}
                                    />
                                    <span>
                                        St. Charles, MO
                                        <br />
                                        Serving surrounding areas
                                    </span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div
                    className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
                    style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
                >
                    <p
                        className="text-xs"
                        style={{ color: "rgba(245,240,232,0.35)" }}
                    >
                        © {new Date().getFullYear()}&nbsp; Lister Outdoor Services. All rights reserved.
                    </p>
                    <p
                        className="text-xs"
                        style={{ color: "rgba(245,240,232,0.35)" }}
                    >
                        St. Charles, MO · Serving surrounding areas
                    </p>
                </div>
            </div>
        </footer>
    );
}