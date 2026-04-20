"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";
import { SITE, NAV_LINKS } from "@/lib/constants";
import Image from "next/image";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", handler, { passive: true });
        return () => window.removeEventListener("scroll", handler);
    }, []);

    return (
        <>
            <motion.header
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
                style={{
                    background: scrolled
                        ? "rgba(13, 40, 24, 0.95)"
                        : "linear-gradient(to bottom, rgba(0,0,0,0.6), transparent)",
                    backdropFilter: scrolled ? "blur(20px)" : "none",
                    borderBottom: scrolled ? "1px solid rgba(201,168,76,0.15)" : "none",
                }}
            >
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 group">

                            {/* Logo Image */}
                            <div className="relative w-11 h-11">
                                <Image
                                    src="/images/llogo.png"
                                    alt="Lister Outdoor Services Logo"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>

                            {/* Logo Text */}
                            <div className="flex flex-col">
                                <span
                                    className="text-xl font-bold tracking-tight leading-none"
                                    style={{
                                        fontFamily: "var(--font-display)",
                                        color: "var(--color-cream)",
                                    }}
                                >
                                    Lister Outdoor Services
                                </span>
                                <span
                                    className="text-[10px] tracking-[0.25em] uppercase"
                                    style={{ color: "var(--color-gold)", letterSpacing: "0.2em" }}
                                >
                                    Lawn Care & Landscaping
                                </span>
                            </div>

                        </Link>

                        {/* Desktop Nav */}
                        <nav className="hidden lg:flex items-center gap-8">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="text-sm font-medium tracking-wide transition-colors duration-200"
                                    style={{
                                        color: "rgba(245,240,232,0.75)",
                                        letterSpacing: "0.04em",
                                    }}
                                    onMouseEnter={(e) =>
                                    ((e.target as HTMLElement).style.color =
                                        "var(--color-gold)")
                                    }
                                    onMouseLeave={(e) =>
                                    ((e.target as HTMLElement).style.color =
                                        "rgba(245,240,232,0.75)")
                                    }
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>

                        {/* Desktop CTA */}
                        <div className="hidden lg:flex items-center gap-3">
                            <a
                                href={SITE.phoneHref}
                                className="flex items-center gap-2 text-sm font-medium transition-colors duration-200"
                                style={{ color: "var(--color-gold)" }}
                            >
                                <Phone size={14} />
                                <span>{SITE.phone}</span>
                            </a>
                            <a href="/contact" className="btn-gold" style={{ padding: "10px 22px", fontSize: "0.8rem" }}>
                                Free Estimate
                            </a>
                        </div>

                        {/* Mobile menu toggle */}
                        <button
                            className="lg:hidden p-2 rounded"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            style={{ color: "var(--color-cream)" }}
                            aria-label="Toggle menu"
                        >
                            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-40 flex flex-col pt-20"
                        style={{ background: "rgba(13,40,24,0.98)", backdropFilter: "blur(20px)" }}
                    >
                        <div className="flex flex-col items-center gap-8 mt-12 px-8">
                            {NAV_LINKS.map((link, i) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 + 0.1 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="text-2xl font-semibold"
                                        style={{
                                            fontFamily: "var(--font-display)",
                                            color: "var(--color-cream)",
                                        }}
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="flex flex-col gap-4 w-full mt-4"
                            >
                                <a
                                    href={SITE.phoneHref}
                                    className="btn-gold text-center justify-center"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    <Phone size={16} />
                                    Call {SITE.phone}
                                </a>
                                <a
                                    href="/contact"
                                    className="btn-outline text-center justify-center"
                                    onClick={() => setMobileOpen(false)}
                                >
                                    Free Estimate
                                </a>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}