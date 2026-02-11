"use client";

import { motion } from "framer-motion";
import { Bot, Code2, LineChart, Zap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Services() {
    const { t } = useLanguage();

    const services = [
        {
            id: "automation",
            icon: Bot,
        },
        {
            id: "saas",
            icon: Code2,
        },
        {
            id: "consulting",
            icon: LineChart,
        },
        {
            id: "integrations",
            icon: Zap,
        },
    ];

    return (
        <section id="services" className="py-24 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        <span className="text-white">{t("services.heading_pre")}</span>{" "}
                        <span className="text-gradient">{t("services.heading_gradient")}</span>
                    </h2>
                    <p className="text-zinc-400 max-w-2xl mx-auto">
                        {t("services.subheading")}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative p-8 rounded-3xl glass-panel overflow-hidden hover:bg-white/10 transition-colors"
                        >
                            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity">
                                <service.icon className="w-24 h-24 text-primary" />
                            </div>

                            <div className="relative z-10">
                                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-6 text-primary">
                                    <service.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-4">
                                    {t(`services.items.${service.id}.title`)}
                                </h3>
                                <p className="text-zinc-400 leading-relaxed">
                                    {t(`services.items.${service.id}.desc`)}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
