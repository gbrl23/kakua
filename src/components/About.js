"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function About() {
    const { t } = useLanguage();

    return (
        <section id="about" className="py-24 px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        <span className="text-white">{t("about.heading_pre")}</span>{" "}
                        <span className="text-gradient">{t("about.heading_gradient")}</span>
                    </h2>
                    <p className="text-zinc-400 text-lg leading-relaxed mb-6">
                        {t("about.p1")}
                    </p>
                    <p className="text-zinc-400 text-lg leading-relaxed">
                        {t("about.p2")}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <div className="aspect-square rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 blur-3xl absolute inset-0" />
                    <div className="relative z-10 p-8 rounded-3xl glass-panel border border-white/10">
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl">
                                    01
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-xl">{t("about.steps.1.title")}</h3>
                                    <p className="text-zinc-400">{t("about.steps.1.desc")}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary font-bold text-xl">
                                    02
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-xl">{t("about.steps.2.title")}</h3>
                                    <p className="text-zinc-400">{t("about.steps.2.desc")}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold text-xl">
                                    03
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-xl">{t("about.steps.3.title")}</h3>
                                    <p className="text-zinc-400">{t("about.steps.3.desc")}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
