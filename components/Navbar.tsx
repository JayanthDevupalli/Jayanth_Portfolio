"use client";

import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "./ThemeProvider";

const navItems = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Certifications", href: "#certifications" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [activeSection, setActiveSection] = useState("about");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { theme, toggleTheme } = useTheme();

    // Handle scroll effect for navbar background
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Scroll Spy Logic
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                rootMargin: "-20% 0px -50% 0px",
                threshold: 0.1,
            }
        );

        const sections = ["about", "skills", "projects", "certifications", "education", "contact"];
        sections.forEach((id) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });

        return () => observer.disconnect();
    }, []);

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const targetId = href.replace("#", "");
        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
            setIsMobileMenuOpen(false);
        }
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? "bg-background/80 backdrop-blur-md shadow-md border-b border-primary/5 py-4"
                : "bg-transparent py-6"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="font-bold text-2xl tracking-tight text-white bg-primary px-3 py-1 rounded-lg shadow-lg shadow-primary/20">
                    JD.
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8 bg-card-bg/50 backdrop-blur-sm px-8 py-3 rounded-full border border-border/40 shadow-sm">
                    {navItems.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            onClick={(e) => scrollToSection(e, item.href)}
                            className={`text-sm font-bold transition-all relative ${activeSection === item.href.substring(1)
                                ? "text-primary"
                                : "text-muted-foreground hover:text-foreground"
                                }`}
                        >
                            {item.name}
                            {activeSection === item.href.substring(1) && (
                                <motion.span
                                    layoutId="activeNavIndicator"
                                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full block"
                                />
                            )}
                        </a>
                    ))}
                </div>

                {/* Action Buttons */}
                <div className="hidden md:flex items-center gap-3">
                    {/* Dark Mode Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="p-2.5 rounded-full bg-card-bg border border-border hover:border-primary/50 transition-all shadow-sm"
                        aria-label="Toggle dark mode"
                    >
                        <motion.div
                            initial={false}
                            animate={{ rotate: theme === "dark" ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {theme === "dark" ? <Sun size={18} className="text-accent" /> : <Moon size={18} className="text-primary" />}
                        </motion.div>
                    </button>
                    <a
                        href="/Jayanth_RESUME.pdf"
                        className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg ${scrolled ? "bg-primary text-white hover:bg-primary/90 shadow-primary/20" : "bg-card-bg text-primary hover:bg-card-hover shadow-black/5"
                            }`}
                    >
                        Resume
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-slate-700 bg-white p-2 rounded-full shadow-sm"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-xl p-6 md:hidden flex flex-col gap-4"
                    >
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={(e) => scrollToSection(e, item.href)}
                                className={`text-lg font-bold py-2 ${activeSection === item.href.substring(1)
                                    ? "text-primary pl-4 border-l-4 border-primary bg-slate-50"
                                    : "text-slate-600 pl-4 border-l-4 border-transparent"
                                    }`}
                            >
                                {item.name}
                            </a>
                        ))}
                        <a
                            href="/Jayanth_RESUME.pdf"
                            className="mt-4 bg-primary text-white text-center py-3 rounded-xl font-bold hover:bg-primary/90"
                        >
                            Download Resume
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
