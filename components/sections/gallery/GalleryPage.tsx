"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

// ── Gallery data ─────────────────────────────────────────────────────────────
// Replace src values with real images. Add as many entries as needed.
const GALLERY_ITEMS = [
    { id: 1, src: "/images/project1.jpg", alt: "Lawn Care and Landscaping", category: "Lawn Care", span: "tall" },
    { id: 2, src: "/images/project2.jpg", alt: "Landscaping bed install with mulch", category: "Landscaping", span: "wide" },
    { id: 3, src: "/images/project3.jpg", alt: "Lawn Care and Landscaping", category: "Lawn Care", span: "normal" },
    { id: 4, src: "/images/project4.jpg", alt: "Lawn Care and Landscaping", category: "Lawn Care", span: "normal" },
    { id: 5, src: "/images/project5.jpg", alt: "Lawn Care and Landscaping", category: "Lawn Care", span: "tall" },
    { id: 6, src: "/images/project6.jpg", alt: "Lawn Care and Landscaping", category: "Lawn Care", span: "normal" },
    { id: 7, src: "/images/project7.jpg", alt: "Lawn Care and Landscaping", category: "Lawn Care", span: "wide" },
    { id: 8, src: "/images/project8.jpg", alt: "Lawn Care and Landscaping", category: "Lawn Care", span: "normal" },
    { id: 9, src: "/images/project9.jpg", alt: "Lawn Care and Landscaping", category: "Lawn Care", span: "normal" },
    { id: 10, src: "/images/project10.jpg", alt: "Lawn Care and Landscaping", category: "Lawn Care", span: "wide" },
    { id: 11, src: "/images/project11.jpg", alt: "Lawn Care and Landscaping", category: "Lawn Care", span: "normal" },
    { id: 12, src: "/images/project12.jpg", alt: "Lawn Care and Landscaping", category: "Lawn Care", span: "tall" },
];

// Height map for masonry feel
const spanHeights: Record<string, string> = {
    normal: "h-56 sm:h-64",
    tall: "h-72 sm:h-80 md:h-96",
    wide: "h-56 sm:h-64",
};

type GalleryItem = typeof GALLERY_ITEMS[0];

// ── Lightbox ─────────────────────────────────────────────────────────────────
function Lightbox({
    items,
    startIndex,
    onClose,
}: {
    items: GalleryItem[];
    startIndex: number;
    onClose: () => void;
}) {
    const [current, setCurrent] = useState(startIndex);
    const touchStartX = useRef<number | null>(null);
    const touchEndX = useRef<number | null>(null);

    const prev = useCallback(() => setCurrent((c) => (c - 1 + items.length) % items.length), [items.length]);
    const next = useCallback(() => setCurrent((c) => (c + 1) % items.length), [items.length]);

    // Keyboard nav
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") prev();
            if (e.key === "ArrowRight") next();
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [prev, next, onClose]);

    // Lock scroll
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => { document.body.style.overflow = ""; };
    }, []);

    // Touch swipe
    const onTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
    };
    const onTouchMove = (e: React.TouchEvent) => {
        touchEndX.current = e.touches[0].clientX;
    };
    const onTouchEnd = () => {
        if (touchStartX.current === null || touchEndX.current === null) return;
        const diff = touchStartX.current - touchEndX.current;
        if (Math.abs(diff) > 50) {
            // eslint-disable-next-line @typescript-eslint/no-unused-expressions
            diff > 0 ? next() : prev();
        }
        touchStartX.current = null;
        touchEndX.current = null;
    };

    const item = items[current];

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-100 flex items-center justify-center"
            style={{ background: "rgba(5,12,8,0.97)", backdropFilter: "blur(20px)" }}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
        >
            {/* Close */}
            <button
                onClick={onClose}
                className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "var(--color-cream)",
                }}
                aria-label="Close"
            >
                <X size={20} />
            </button>

            {/* Counter */}
            <div
                className="absolute top-5 left-1/2 -translate-x-1/2 text-xs tracking-[0.15em] uppercase"
                style={{ color: "rgba(245,240,232,0.4)" }}
            >
                {current + 1} / {items.length}
            </div>

            {/* Prev button — desktop */}
            <button
                onClick={prev}
                className="absolute left-4 sm:left-6 z-20 w-11 h-11 rounded-full items-center justify-center transition-all hidden sm:flex"
                style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(201,168,76,0.2)",
                    color: "var(--color-cream)",
                }}
                aria-label="Previous"
            >
                <ChevronLeft size={22} />
            </button>

            {/* Next button — desktop */}
            <button
                onClick={next}
                className="absolute right-4 sm:right-6 z-20 w-11 h-11 rounded-full items-center justify-center transition-all hidden sm:flex"
                style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(201,168,76,0.2)",
                    color: "var(--color-cream)",
                }}
                aria-label="Next"
            >
                <ChevronRight size={22} />
            </button>

            {/* Image */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-full h-full flex items-center justify-center px-4 sm:px-20 py-20"
                >
                    <div className="relative w-full max-w-5xl h-full max-h-[80vh]">
                        <Image
                            src={item.src}
                            alt={item.alt}
                            fill
                            className="object-contain"
                            sizes="(max-width: 768px) 100vw, 80vw"
                            priority
                        />
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Caption */}
            <div
                className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center px-6"
                style={{ maxWidth: "500px" }}
            >
                <p
                    className="text-sm font-medium mb-1"
                    style={{ color: "var(--color-cream)" }}
                >
                    {item.alt}
                </p>
                <span
                    className="text-xs tracking-[0.12em] uppercase px-2 py-1 rounded"
                    style={{
                        background: "rgba(201,168,76,0.12)",
                        border: "1px solid rgba(201,168,76,0.25)",
                        color: "var(--color-gold)",
                    }}
                >
                    {item.category}
                </span>
            </div>

            {/* Mobile swipe hint (first open only) */}
            <div
                className="absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-2 sm:hidden"
                style={{ color: "rgba(245,240,232,0.25)" }}
            >
                <ChevronLeft size={14} />
                <span className="text-[10px] tracking-widest uppercase">Swipe</span>
                <ChevronRight size={14} />
            </div>
        </motion.div>
    );
}

// ── Main gallery page ─────────────────────────────────────────────────────────
export default function GalleryPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

    const filtered =
        activeCategory === "All"
            ? GALLERY_ITEMS
            : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

    const openLightbox = (index: number) => setLightboxIndex(index);
    const closeLightbox = useCallback(() => setLightboxIndex(null), []);

    return (
        <>
            {/* ── Hero ── */}
            <section
                className="relative pt-40 pb-16 overflow-hidden"
                style={{
                    background: "linear-gradient(160deg, var(--color-forest) 0%, var(--color-charcoal) 100%)",
                }}
            >
                <div
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-125 h-50 rounded-full blur-3xl pointer-events-none opacity-20"
                    style={{ background: "var(--color-gold)" }}
                />
                <div
                    className="absolute top-0 left-[15%] w-px h-full opacity-10 pointer-events-none"
                    style={{ background: "linear-gradient(to bottom, var(--color-gold), transparent)" }}
                />

                <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.span
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-xs font-semibold tracking-[0.2em] uppercase mb-5 block"
                        style={{ color: "var(--color-gold)" }}
                    >
                        Our Work
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] mb-6 max-w-3xl"
                        style={{ fontFamily: "var(--font-display)", color: "var(--color-cream)" }}
                    >
                        Results That
                        <br />
                        <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                            Speak for Themselves
                        </em>
                    </motion.h1>

                    <motion.span
                        className="gold-line block mb-6"
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        style={{ transformOrigin: "left" }}
                    />

                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.75 }}
                        className="text-base leading-relaxed max-w-xl"
                        style={{ color: "rgba(245,240,232,0.6)", fontWeight: 300 }}
                    >
                        Browse finished projects and on-site work.
                        Click any photo to view full screen.
                    </motion.p>
                </div>
            </section>

            {/* ── Grid ── */}
            <section
                className="relative py-16 overflow-hidden"
                style={{ background: "var(--color-charcoal)" }}
            >
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCategory}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.35 }}
                            className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4"
                        >
                            {filtered.map((item, index) => (
                                <Reveal key={item.id} delay={index * 0.04} direction="none">
                                    <motion.div
                                        whileHover={{ scale: 1.01 }}
                                        transition={{ duration: 0.25 }}
                                        className={`relative w-full overflow-hidden rounded cursor-pointer group break-inside-avoid mb-4 ${spanHeights[item.span]}`}
                                        style={{ border: "1px solid rgba(255,255,255,0.06)" }}
                                        onClick={() => openLightbox(index)}
                                        role="button"
                                        tabIndex={0}
                                        aria-label={`View: ${item.alt}`}
                                        onKeyDown={(e) => e.key === "Enter" && openLightbox(index)}
                                    >
                                        <Image
                                            src={item.src}
                                            alt={item.alt}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        />

                                        {/* Overlay */}
                                        <div
                                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                                            style={{ background: "rgba(10,24,18,0.55)" }}
                                        >
                                            <div
                                                className="w-12 h-12 rounded-full flex items-center justify-center"
                                                style={{
                                                    background: "rgba(201,168,76,0.15)",
                                                    border: "1px solid rgba(201,168,76,0.5)",
                                                    color: "var(--color-gold)",
                                                }}
                                            >
                                                <ZoomIn size={20} />
                                            </div>
                                        </div>

                                        {/* Category tag */}
                                        <div
                                            className="absolute bottom-3 left-3 px-2.5 py-1 rounded text-xs font-semibold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                            style={{
                                                background: "rgba(13,40,24,0.9)",
                                                backdropFilter: "blur(8px)",
                                                border: "1px solid rgba(201,168,76,0.3)",
                                                color: "var(--color-gold)",
                                            }}
                                        >
                                            {item.category}
                                        </div>
                                    </motion.div>
                                </Reveal>
                            ))}
                        </motion.div>
                    </AnimatePresence>

                    {filtered.length === 0 && (
                        <div className="text-center py-24">
                            <p style={{ color: "rgba(245,240,232,0.4)" }}>No photos in this category yet.</p>
                        </div>
                    )}
                </div>
            </section>

            {/* ── CTA ── */}
            <section
                className="py-20"
                style={{
                    background: "linear-gradient(135deg, var(--color-forest) 0%, var(--color-charcoal) 100%)",
                    borderTop: "1px solid rgba(201,168,76,0.15)",
                }}
            >
                <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
                    <Reveal>
                        <h2
                            className="text-3xl sm:text-4xl font-bold mb-4"
                            style={{ fontFamily: "var(--font-display)", color: "var(--color-cream)" }}
                        >
                            Ready for Your Own{" "}
                            <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                                Transformation?
                            </em>
                        </h2>
                    </Reveal>
                    <Reveal delay={0.1}>
                        <p className="text-base mb-8" style={{ color: "rgba(245,240,232,0.6)" }}>
                            Get your free estimate and let&apos;s talk about your property.
                        </p>
                    </Reveal>
                    <Reveal delay={0.2}>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a href="tel:2568562558" className="btn-gold justify-center">
                                Call 256-856-2558
                            </a>
                            <a href="/contact" className="btn-outline justify-center">
                                Request a Quote
                            </a>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Lightbox */}
            <AnimatePresence>
                {lightboxIndex !== null && (
                    <Lightbox
                        items={filtered}
                        startIndex={lightboxIndex}
                        onClose={closeLightbox}
                    />
                )}
            </AnimatePresence>

            <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
        </>
    );
}