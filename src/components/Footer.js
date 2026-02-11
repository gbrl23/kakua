"use client";

import { Zap, Twitter, Linkedin, Github } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
    const { t } = useLanguage();

    return (
        <footer className="py-12 px-6 border-t border-white/10 bg-black">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-2">
                    <div className="w-32 h-10 relative">
                        <img
                            src="/logo.png"
                            alt="KAKUA"
                            className="object-contain w-full h-full"
                        />
                    </div>
                </div>

                <div className="text-zinc-500 text-sm">
                    © {new Date().getFullYear()} Kakua.co. {t("footer.rights")}
                </div>

                <div className="flex items-center gap-6">
                    <Link href="#" className="text-zinc-400 hover:text-primary transition-colors">
                        <Twitter className="w-5 h-5" />
                    </Link>
                    <Link href="#" className="text-zinc-400 hover:text-primary transition-colors">
                        <Linkedin className="w-5 h-5" />
                    </Link>
                    <Link href="#" className="text-zinc-400 hover:text-primary transition-colors">
                        <Github className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </footer>
    );
}
