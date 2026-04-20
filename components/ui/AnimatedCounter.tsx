"use client";

import { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";

interface CounterProps {
    value: number;
    suffix?: string;
    duration?: number;
}

export default function AnimatedCounter({
    value,
    suffix = "",
    duration = 2000,
}: CounterProps) {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-50px" });
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!inView) return;
        const start = Date.now();
        const tick = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * value));
            if (progress < 1) requestAnimationFrame(tick);
            else setCount(value);
        };
        requestAnimationFrame(tick);
    }, [inView, value, duration]);

    return (
        <span ref={ref}>
            {count}
            {suffix}
        </span>
    );
}