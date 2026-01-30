"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface SkillBarProps {
    name: string;
    level: number;
    color?: string;
    delay?: number;
}

export default function SkillBar({ name, level, color = "primary", delay = 0 }: SkillBarProps) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.3 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div ref={ref} className="group">
            <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">{name}</span>
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isVisible ? 1 : 0 }}
                    transition={{ delay: delay + 0.5, duration: 0.3 }}
                    className="text-xs font-bold text-muted-foreground"
                >
                    {level}%
                </motion.span>
            </div>
            <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: isVisible ? `${level}%` : 0 }}
                    transition={{ delay, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full rounded-full bg-gradient-to-r ${color === "primary"
                            ? "from-primary to-primary/80"
                            : color === "accent"
                                ? "from-accent to-accent/80"
                                : "from-purple-500 to-purple-400"
                        } shadow-sm`}
                />
            </div>
        </div>
    );
}
