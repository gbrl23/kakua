"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

const technologies = [
    "Next.js", "React", "Tailwind CSS", "Node.js", "Python", "OpenAI", "Supabase", "Vercel", "Framer Motion", "TypeScript"
];

export default function TechStack() {
    const { t } = useLanguage();

    return (
        <section id="tech" className="py-20 border-y border-white/5 bg-black/50 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-7xl mx-auto px-6 mb-12 text-center"
            >
                <h2 className="text-2xl font-bold text-zinc-500 uppercase tracking-widest">
                    {t("tech.heading")}
                </h2>
            </motion.div>

            <div className="relative flex overflow-x-hidden group">
                <div className="animate-marquee whitespace-nowrap flex gap-12 items-center">
                    {[...technologies, ...technologies, ...technologies].map((tech, index) => (
                        <span
                            key={index}
                            className="text-4xl font-bold text-transparent stroke-text hover:text-primary transition-colors cursor-default"
                            style={{ WebkitTextStroke: "1px rgba(255, 255, 255, 0.2)" }}
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex gap-12 items-center ml-12">
                    {[...technologies, ...technologies, ...technologies].map((tech, index) => (
                        <span
                            key={`duplicate-${index}`}
                            className="text-4xl font-bold text-transparent stroke-text hover:text-primary transition-colors cursor-default"
                            style={{ WebkitTextStroke: "1px rgba(255, 255, 255, 0.2)" }}
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
