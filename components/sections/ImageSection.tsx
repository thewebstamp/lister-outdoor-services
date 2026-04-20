"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import Image from "next/image";

export default function ImageSection() {
    return (
        <section className="relative lg:hidden overflow-hidden">
            {/* Animated gold radial */}
            <motion.div
                className="absolute inset-0 pointer-events-none"
                animate={{ opacity: [0.4, 0.7, 0.4] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{
                    background:
                        "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(201,168,76,0.12) 0%, transparent 70%)",
                }}
            />

            {/* Horizontal gold lines */}
            <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                    background:
                        "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
                    opacity: 0.8,
                }}
            />
            <div
                className="absolute bottom-0 left-0 right-0 h-px"
                style={{
                    background:
                        "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
                    opacity: 0.8,
                }}
            />

            <div
                className="absolute inset-0 opacity-[0.1] pointer-events-none"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(0deg, transparent, transparent 60px, rgba(201,168,76,0.7) 60px, rgba(201,168,76,0.5) 61px), repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(201,168,76,0.7) 60px, rgba(201,168,76,0.7) 61px)",
                }}
            />

            <div className="relative z-10 w-full h-80">
                <Reveal>
                    <Image
                        src="/images/project3.jpg"
                        alt="Lister Outdoor Services"
                        fill
                        className="object-cover"
                    />
                </Reveal>
            </div>
        </section>
    );
}