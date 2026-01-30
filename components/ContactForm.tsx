"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface FormData {
    name: string;
    email: string;
    message: string;
}

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        message: "",
    });
    const [status, setStatus] = useState<FormStatus>("idle");
    const [errors, setErrors] = useState<Partial<FormData>>({});

    const validateForm = (): boolean => {
        const newErrors: Partial<FormData> = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Please enter a valid email";
        }

        if (!formData.message.trim()) {
            newErrors.message = "Message is required";
        } else if (formData.message.trim().length < 10) {
            newErrors.message = "Message must be at least 10 characters";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setStatus("loading");

        // Simulate form submission (replace with EmailJS integration)
        // To integrate EmailJS:
        // 1. Install: npm install @emailjs/browser
        // 2. Import: import emailjs from '@emailjs/browser'
        // 3. Replace the setTimeout below with:
        // emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData, 'YOUR_PUBLIC_KEY')
        //   .then(() => { setStatus("success"); setFormData({ name: "", email: "", message: "" }); })
        //   .catch(() => setStatus("error"));

        setTimeout(() => {
            setStatus("success");
            setFormData({ name: "", email: "", message: "" });
            setTimeout(() => setStatus("idle"), 3000);
        }, 1500);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name as keyof FormData]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto space-y-6">
            <div>
                <label htmlFor="name" className="block text-sm font-bold text-foreground mb-2">
                    Your Name
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-5 py-4 rounded-2xl bg-card-bg border ${errors.name ? 'border-red-500' : 'border-border'} text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all`}
                    placeholder="John Doe"
                    disabled={status === "loading"}
                />
                <AnimatePresence>
                    {errors.name && (
                        <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="text-red-500 text-sm mt-1 flex items-center gap-1"
                        >
                            <AlertCircle size={14} /> {errors.name}
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>

            <div>
                <label htmlFor="email" className="block text-sm font-bold text-foreground mb-2">
                    Your Email
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full px-5 py-4 rounded-2xl bg-card-bg border ${errors.email ? 'border-red-500' : 'border-border'} text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all`}
                    placeholder="john@example.com"
                    disabled={status === "loading"}
                />
                <AnimatePresence>
                    {errors.email && (
                        <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="text-red-500 text-sm mt-1 flex items-center gap-1"
                        >
                            <AlertCircle size={14} /> {errors.email}
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>

            <div>
                <label htmlFor="message" className="block text-sm font-bold text-foreground mb-2">
                    Your Message
                </label>
                <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-5 py-4 rounded-2xl bg-card-bg border ${errors.message ? 'border-red-500' : 'border-border'} text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none`}
                    placeholder="Tell me about your project..."
                    disabled={status === "loading"}
                />
                <AnimatePresence>
                    {errors.message && (
                        <motion.p
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="text-red-500 text-sm mt-1 flex items-center gap-1"
                        >
                            <AlertCircle size={14} /> {errors.message}
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>

            <motion.button
                type="submit"
                disabled={status === "loading" || status === "success"}
                whileHover={{ scale: status === "idle" ? 1.02 : 1 }}
                whileTap={{ scale: status === "idle" ? 0.98 : 1 }}
                className={`w-full py-4 px-8 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${status === "success"
                        ? "bg-green-500 text-white"
                        : status === "error"
                            ? "bg-red-500 text-white"
                            : "bg-gradient-to-r from-primary to-primary/90 text-white hover:shadow-xl hover:shadow-primary/30"
                    }`}
            >
                {status === "loading" ? (
                    <>
                        <Loader2 size={20} className="animate-spin" /> Sending...
                    </>
                ) : status === "success" ? (
                    <>
                        <CheckCircle2 size={20} /> Message Sent!
                    </>
                ) : status === "error" ? (
                    <>
                        <AlertCircle size={20} /> Failed to Send
                    </>
                ) : (
                    <>
                        <Send size={20} /> Send Message
                    </>
                )}
            </motion.button>
        </form>
    );
}
