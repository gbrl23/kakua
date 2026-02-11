"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useEffect } from "react";

export default function Hero({ onOpenDiagnostico }) {
    const { t } = useLanguage();

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 25, stiffness: 700 };
    const dx = useSpring(mouseX, springConfig);
    const dy = useSpring(mouseY, springConfig);

    const translate1 = useTransform(dx, [-500, 500], [-20, 20]);
    const translate2 = useTransform(dy, [-500, 500], [-20, 20]);

    useEffect(() => {
        const handleMouseMove = (e) => {
            const { clientX, clientY } = e;
            const moveX = clientX - window.innerWidth / 2;
            const moveY = clientY - window.innerHeight / 2;
            mouseX.set(moveX);
            mouseY.set(moveY);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <motion.div
                    style={{ x: translate1, y: translate2 }}
                    className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-pulse"
                />
                <motion.div
                    style={{ x: translate2, y: translate1 }}
                    className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] animate-pulse delay-1000"
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-deep-purple/30 rounded-full blur-[100px]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                <motion.div
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm"
                >
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-zinc-300">
                        {t("hero.tagline")}
                    </span>
                </motion.div>

                <motion.h1
                    className="flex justify-center mb-8"
                >
                    <div className="w-64 md:w-96 drop-shadow-[0_0_30px_rgba(0,255,38,0.2)]">
                        <img
                            src="/logo.png"
                            alt="KAKUA"
                            className="w-full h-auto object-contain"
                        />
                    </div>
                </motion.h1>

                <motion.p
                    className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed"
                >
                    {t("hero.description")}
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <motion.button
                        whileHover={{ scale: 1.05, boxShadow: "0 0 20px var(--primary-glow)" }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onOpenDiagnostico}
                        className="px-8 py-4 rounded-full bg-primary text-black font-bold text-lg hover:bg-primary/90 transition-all"
                    >
                        {t("hero.cta_primary")}
                    </motion.button>
                    <motion.a
                        whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
                        whileTap={{ scale: 0.95 }}
                        href="#services"
                        className="px-8 py-4 bg-white/5 text-white font-semibold rounded-full border border-white/10 transition-all"
                    >
                        {t("hero.cta_secondary")}
                    </motion.a>
                </motion.div>
            </div>

            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-30" />
        </section>
    );
}

