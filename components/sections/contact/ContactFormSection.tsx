"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, AlertCircle, ChevronDown } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { SITE } from "@/lib/constants";

const SERVICE_OPTIONS = [
    "Lawn Maintenance & Mowing",
    "Landscaping & Full Yard Install",
    "Mulching & Flower Beds",
    "Bush Trimming & Property Cleanup",
    "Excavation",
    "Grading & Drainage",
    "Land Clearing & Brush Removal",
    "Driveway Prep & Site Prep",
    "Fence Building",
    "Property Makeover",
    "Light Demolition",
    "Other / Not Sure Yet",
];

type FormState = {
    name: string;
    phone: string;
    email: string;
    service: string;
    city: string;
    message: string;
};

type FormStatus = "idle" | "submitting" | "success" | "error";

const inputBase: React.CSSProperties = {
    width: "100%",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "4px",
    padding: "14px 16px",
    color: "var(--color-cream)",
    fontFamily: "var(--font-body)",
    fontSize: "0.9rem",
    outline: "none",
    transition: "border-color 0.2s",
};

function FormField({
    label,
    required,
    children,
}: {
    label: string;
    required?: boolean;
    children: React.ReactNode;
}) {
    return (
        <div>
            <label
                className="block text-xs font-semibold tracking-widest uppercase mb-2"
                style={{ color: "rgba(245,240,232,0.55)" }}
            >
                {label}
                {required && (
                    <span className="ml-1" style={{ color: "var(--color-gold)" }}>
                        *
                    </span>
                )}
            </label>
            {children}
        </div>
    );
}

export default function ContactFormSection() {
    const [form, setForm] = useState<FormState>({
        name: "",
        phone: "",
        email: "",
        service: "",
        city: "",
        message: "",
    });
    const [status, setStatus] = useState<FormStatus>("idle");
    const [focusedField, setFocusedField] = useState<string | null>(null);

    const handleChange = (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >
    ) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("submitting");

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            if (!res.ok) {
                const data = await res.json().catch(() => ({}));
                console.error("Form error:", data);
                setStatus("error");
                return;
            }

            setStatus("success");
        } catch (err) {
            console.error("Network error:", err);
            setStatus("error");
        }
    };

    const borderFocus = (field: string) =>
        focusedField === field
            ? "rgba(201,168,76,0.6)"
            : "rgba(255,255,255,0.1)";

    return (
        <section
            className="relative py-24 overflow-hidden"
            style={{ background: "var(--color-charcoal)" }}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">

                    {/* Left: copy */}
                    <div className="lg:col-span-2">
                        <Reveal>
                            <span
                                className="text-xs font-semibold tracking-[0.2em] uppercase mb-4 block"
                                style={{ color: "var(--color-gold)" }}
                            >
                                Free Estimate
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
                                Tell Us About
                                <br />
                                <em className="not-italic" style={{ color: "var(--color-gold)" }}>
                                    Your Outdoor Project
                                </em>
                            </h2>
                        </Reveal>

                        <Reveal delay={0.15}>
                            <span className="gold-line mb-8 block" />
                        </Reveal>

                        <Reveal delay={0.2}>
                            <p
                                className="text-base leading-relaxed mb-8"
                                style={{ color: "rgba(245,240,232,0.6)", fontWeight: 300 }}
                            >
                                Share a few details about your property and what you need done.
                                The Lister Outdoor Services team will review your request and
                                reach out quickly with a clear, no-pressure estimate.
                            </p>
                        </Reveal>

                        {/* What to expect */}
                        <Reveal delay={0.25}>
                            <div
                                className="p-6 rounded"
                                style={{
                                    background: "rgba(201,168,76,0.06)",
                                    border: "1px solid rgba(201,168,76,0.2)",
                                }}
                            >
                                <p
                                    className="text-xs font-semibold tracking-[0.12em] uppercase mb-4"
                                    style={{ color: "var(--color-gold)" }}
                                >
                                    What Happens Next
                                </p>

                                <ul className="space-y-3">
                                    {[
                                        "We review your request within 24 hours",
                                        "We schedule your free on-site estimate",
                                        "You receive a clear, honest quote",
                                        "You decide how to move forward",
                                    ].map((step, i) => (
                                        <li
                                            key={step}
                                            className="flex items-center gap-3 text-sm"
                                            style={{ color: "rgba(245,240,232,0.7)" }}
                                        >
                                            <span
                                                className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                                                style={{
                                                    background: "rgba(201,168,76,0.15)",
                                                    color: "var(--color-gold)",
                                                    border: "1px solid rgba(201,168,76,0.3)",
                                                }}
                                            >
                                                {i + 1}
                                            </span>
                                            {step}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>

                        {/* Prefer to call */}
                        <Reveal delay={0.3}>
                            <div className="mt-6">
                                <p
                                    className="text-sm mb-2"
                                    style={{ color: "rgba(245,240,232,0.4)" }}
                                >
                                    Prefer to call or text?
                                </p>
                                <a
                                    href={SITE.phoneHref}
                                    className="text-lg font-semibold"
                                    style={{ color: "var(--color-gold)" }}
                                >
                                    {SITE.phone}
                                </a>
                            </div>
                        </Reveal>
                    </div>

                    {/* Right: Form */}
                    <Reveal delay={0.2} direction="right" className="lg:col-span-3">
                        <div
                            className="rounded p-8 sm:p-10"
                            style={{
                                background: "rgba(255,255,255,0.02)",
                                border: "1px solid rgba(255,255,255,0.07)",
                            }}
                        >
                            <AnimatePresence mode="wait">
                                {status === "success" ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="flex flex-col items-center justify-center text-center py-16 gap-5"
                                    >
                                        <div
                                            className="w-16 h-16 rounded-full flex items-center justify-center"
                                            style={{
                                                background: "rgba(201,168,76,0.15)",
                                                border: "1px solid rgba(201,168,76,0.4)",
                                            }}
                                        >
                                            <CheckCircle size={32} style={{ color: "var(--color-gold)" }} />
                                        </div>

                                        <h3
                                            className="text-2xl font-bold"
                                            style={{
                                                fontFamily: "var(--font-display)",
                                                color: "var(--color-cream)",
                                            }}
                                        >
                                            Request Received!
                                        </h3>

                                        <p
                                            className="text-sm leading-relaxed max-w-sm"
                                            style={{ color: "rgba(245,240,232,0.6)" }}
                                        >
                                            Thanks for contacting Lister Outdoor Services.
                                            We&apos;ll be in touch within 24 hours to schedule your free estimate.
                                        </p>

                                        <a href={SITE.phoneHref} className="btn-gold mt-2">
                                            Or call us now: {SITE.phone}
                                        </a>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key="form"
                                        onSubmit={handleSubmit}
                                        className="space-y-6"
                                    >
                                        {/* Row: Name + Phone */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <FormField label="Full Name" required>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={form.name}
                                                    onChange={handleChange}
                                                    onFocus={() => setFocusedField("name")}
                                                    onBlur={() => setFocusedField(null)}
                                                    required
                                                    placeholder="John Smith"
                                                    style={{
                                                        ...inputBase,
                                                        borderColor: borderFocus("name"),
                                                    }}
                                                />
                                            </FormField>

                                            <FormField label="Phone / Text" required>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={form.phone}
                                                    onChange={handleChange}
                                                    onFocus={() => setFocusedField("phone")}
                                                    onBlur={() => setFocusedField(null)}
                                                    required
                                                    placeholder="256-000-0000"
                                                    style={{
                                                        ...inputBase,
                                                        borderColor: borderFocus("phone"),
                                                    }}
                                                />
                                            </FormField>
                                        </div>

                                        {/* Email */}
                                        <FormField label="Email Address">
                                            <input
                                                type="email"
                                                name="email"
                                                value={form.email}
                                                onChange={handleChange}
                                                onFocus={() => setFocusedField("email")}
                                                onBlur={() => setFocusedField(null)}
                                                placeholder="you@email.com"
                                                style={{
                                                    ...inputBase,
                                                    borderColor: borderFocus("email"),
                                                }}
                                            />
                                        </FormField>

                                        {/* Service + City */}
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <FormField label="Service Needed" required>
                                                <div className="relative">
                                                    <select
                                                        name="service"
                                                        value={form.service}
                                                        onChange={handleChange}
                                                        onFocus={() => setFocusedField("service")}
                                                        onBlur={() => setFocusedField(null)}
                                                        required
                                                        style={{
                                                            ...inputBase,
                                                            appearance: "none",
                                                            cursor: "pointer",
                                                            borderColor: borderFocus("service"),
                                                            color: form.service
                                                                ? "var(--color-cream)"
                                                                : "rgba(245,240,232,0.35)",
                                                        }}
                                                    >
                                                        <option value="" disabled>
                                                            Select a service
                                                        </option>
                                                        {SERVICE_OPTIONS.map((opt) => (
                                                            <option
                                                                key={opt}
                                                                value={opt}
                                                                style={{ background: "#1a1a1a", color: "var(--color-cream)" }}
                                                            >
                                                                {opt}
                                                            </option>
                                                        ))}
                                                    </select>

                                                    <ChevronDown
                                                        size={16}
                                                        className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
                                                        style={{ color: "rgba(245,240,232,0.4)" }}
                                                    />
                                                </div>
                                            </FormField>

                                            <FormField label="Your City">
                                                <input
                                                    type="text"
                                                    name="city"
                                                    value={form.city}
                                                    onChange={handleChange}
                                                    onFocus={() => setFocusedField("city")}
                                                    onBlur={() => setFocusedField(null)}
                                                    placeholder="Northwest Alabama..."
                                                    style={{
                                                        ...inputBase,
                                                        borderColor: borderFocus("city"),
                                                    }}
                                                />
                                            </FormField>
                                        </div>

                                        {/* Message */}
                                        <FormField label="Tell Us More">
                                            <textarea
                                                name="message"
                                                value={form.message}
                                                onChange={handleChange}
                                                onFocus={() => setFocusedField("message")}
                                                onBlur={() => setFocusedField(null)}
                                                rows={5}
                                                placeholder="Tell us about your property and what you need done..."
                                                style={{
                                                    ...inputBase,
                                                    resize: "vertical",
                                                    borderColor: borderFocus("message"),
                                                }}
                                            />
                                        </FormField>

                                        {/* Error */}
                                        <AnimatePresence>
                                            {status === "error" && (
                                                <motion.div
                                                    initial={{ opacity: 0, y: -8 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0 }}
                                                    className="flex items-center gap-2 text-sm p-3 rounded"
                                                    style={{
                                                        background: "rgba(255,80,80,0.1)",
                                                        border: "1px solid rgba(255,80,80,0.2)",
                                                        color: "#ff8080",
                                                    }}
                                                >
                                                    <AlertCircle size={16} />
                                                    Something went wrong. Please call {SITE.phone}.
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        {/* Submit */}
                                        <motion.button
                                            type="submit"
                                            disabled={status === "submitting"}
                                            className="btn-gold w-full justify-center"
                                        >
                                            {status === "submitting" ? "Sending..." : "Request My Free Estimate"}
                                        </motion.button>

                                        <p
                                            className="text-xs text-center"
                                            style={{ color: "rgba(245,240,232,0.3)" }}
                                        >
                                            We respond quickly during business hours.
                                        </p>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}