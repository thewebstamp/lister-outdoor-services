"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone } from "lucide-react";
import { SITE } from "@/lib/constants";

export default function FloatingCTA() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handler = () => setVisible(window.scrollY > 400);
        window.addEventListener("scroll", handler, { passive: true });
        return () => window.removeEventListener("scroll", handler);
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.a
                    href={SITE.phoneHref}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full shadow-2xl"
                    style={{
                        background: "linear-gradient(135deg, var(--color-gold), var(--color-gold-dim))",
                        color: "var(--color-forest)",
                        padding: "14px 24px",
                        fontFamily: "var(--font-body)",
                        fontWeight: 700,
                        fontSize: "0.85rem",
                        letterSpacing: "0.05em",
                        boxShadow: "0 8px 40px rgba(201,168,76,0.4)",
                        textDecoration: "none",
                    }}
                >
                    <Phone size={18} />
                    <span className="hidden sm:inline">Call Now</span>
                </motion.a>
            )}
        </AnimatePresence>
    );
}