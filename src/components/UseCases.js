"use client";

import { motion } from "framer-motion";
import { MessageCircle, ShoppingBag, Calendar, CheckCircle2, Home, BookOpen } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function UseCases() {
    const { t } = useLanguage();

    const cases = [
        {
            id: "clinic",
            icon: Calendar,
            color: "text-primary",
            bg: "bg-primary/10",
            border: "border-primary/20",
        },
        {
            id: "ecommerce",
            icon: ShoppingBag,
            color: "text-secondary",
            bg: "bg-secondary/10",
            border: "border-secondary/20",
        },
        {
            id: "realestate",
            icon: Home,
            color: "text-primary",
            bg: "bg-primary/10",
            border: "border-primary/20",
        },
        {
            id: "education",
            icon: BookOpen,
            color: "text-secondary",
            bg: "bg-secondary/10",
            border: "border-secondary/20",
        },
    ];

    return (
        <section className="relative py-24 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        <span className="mr-3 text-white">{t("useCases.heading_pre")}</span>
                        <span className="text-gradient">{t("useCases.heading_gradient")}</span>
                    </h2>
                    <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
                        {t("useCases.subheading")}
                    </p>
                </motion.div>

                {/* Use Cases Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    {cases.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            className={`glass-panel p-8 rounded-2xl relative overflow-hidden group hover:bg-white/5 transition-colors border ${item.border}`}
                        >
                            <div className={`p-3 rounded-xl w-fit mb-6 ${item.bg}`}>
                                <item.icon className={`w-8 h-8 ${item.color}`} />
                            </div>

                            <h3 className="text-2xl font-bold mb-3">{t(`useCases.cases.${item.id}.title`)}</h3>
                            <p className="text-lg text-white mb-4 font-medium">
                                {t(`useCases.cases.${item.id}.desc`)}
                            </p>

                            <div className="flex items-start gap-3 text-zinc-400">
                                <CheckCircle2 className={`w-5 h-5 flex-shrink-0 mt-1 ${item.color}`} />
                                <p className="text-sm leading-relaxed">
                                    {t(`useCases.cases.${item.id}.detail`)}
                                </p>
                            </div>

                            {/* Decorative gradient */}
                            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-transparent to-${item.color === "text-primary" ? "primary" : "secondary"}/5 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity`} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
