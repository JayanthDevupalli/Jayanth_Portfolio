"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TypeWriterProps {
    texts: string[];
    typingSpeed?: number;
    deletingSpeed?: number;
    delayBetweenTexts?: number;
    className?: string;
}

export default function TypeWriter({
    texts,
    typingSpeed = 100,
    deletingSpeed = 50,
    delayBetweenTexts = 2000,
    className = "",
}: TypeWriterProps) {
    const [currentTextIndex, setCurrentTextIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        const currentFullText = texts[currentTextIndex];

        if (isPaused) {
            const pauseTimer = setTimeout(() => {
                setIsPaused(false);
                setIsDeleting(true);
            }, delayBetweenTexts);
            return () => clearTimeout(pauseTimer);
        }

        if (isDeleting) {
            if (displayedText === "") {
                setIsDeleting(false);
                setCurrentTextIndex((prev) => (prev + 1) % texts.length);
            } else {
                const timer = setTimeout(() => {
                    setDisplayedText(displayedText.slice(0, -1));
                }, deletingSpeed);
                return () => clearTimeout(timer);
            }
        } else {
            if (displayedText === currentFullText) {
                setIsPaused(true);
            } else {
                const timer = setTimeout(() => {
                    setDisplayedText(currentFullText.slice(0, displayedText.length + 1));
                }, typingSpeed);
                return () => clearTimeout(timer);
            }
        }
    }, [displayedText, isDeleting, isPaused, currentTextIndex, texts, typingSpeed, deletingSpeed, delayBetweenTexts]);

    return (
        <span className={className}>
            {displayedText}
            <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
                className="inline-block w-[3px] h-[1em] bg-primary ml-1 align-middle"
            />
        </span>
    );
}
