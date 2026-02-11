"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import { Copy, Link as LinkIcon, Sparkles, CheckCircle2 } from "lucide-react";

export default function SalesGenerator() {
    const [item, setItem] = useState("");
    const [price, setPrice] = useState("");
    const [generatedUrl, setGeneratedUrl] = useState("");
    const [copied, setCopied] = useState(false);

    const generateLink = () => {
        if (!item || !price) return;

        // Convert price to cents
        const amountInCents = Math.round(parseFloat(price.replace(",", ".")) * 100);
        const baseUrl = window.location.origin;
        const url = `${baseUrl}/checkout?amount=${amountInCents}&item=${encodeURIComponent(item)}`;

        setGeneratedUrl(url);
        setCopied(false);
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(generatedUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <main className="min-h-screen bg-background relative overflow-hidden flex flex-col items-center justify-center p-6">
            <div className="noise-overlay" />
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,rgba(0,255,38,0.1),transparent_50%)]" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 w-full max-w-lg"
            >
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4">
                        <Sparkles className="w-3 h-3" />
                        Admin Tool
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-2">Gerador de Vendas</h1>
                    <p className="text-zinc-400">Crie links de checkout personalizados para seus clientes.</p>
                </div>

                <div className="glass-panel p-8 rounded-3xl border border-white/10">
                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-zinc-400 mb-2">Nome do Serviço / Item</label>
                            <input
                                type="text"
                                value={item}
                                onChange={(e) => setItem(e.target.value)}
                                placeholder="Ex: Consultoria em IA"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-zinc-400 mb-2">Valor (R$)</label>
                            <input
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                placeholder="Ex: 500.00"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50 transition-colors"
                            />
                        </div>

                        <button
                            onClick={generateLink}
                            disabled={!item || !price}
                            className="w-full py-4 bg-primary text-black font-bold rounded-xl hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(0,255,38,0.2)]"
                        >
                            Gerar Link de Checkout
                        </button>
                    </div>

                    {generatedUrl && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            className="mt-8 pt-8 border-t border-white/10"
                        >
                            <label className="block text-sm font-medium text-zinc-400 mb-2">Link Gerado</label>
                            <div className="flex gap-2">
                                <input
                                    readOnly
                                    value={generatedUrl}
                                    className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-zinc-400 text-sm overflow-hidden text-ellipsis whitespace-nowrap"
                                />
                                <button
                                    onClick={copyToClipboard}
                                    className={`px-4 py-3 rounded-xl transition-all ${copied ? "bg-green-500 text-white" : "bg-white/10 text-white hover:bg-white/20"}`}
                                >
                                    {copied ? <CheckCircle2 className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                                </button>
                            </div>
                            <p className="mt-4 text-xs text-zinc-500 italic">
                                Envie este link para o cliente. Ele verá a página de checkout futurista.
                            </p>
                        </motion.div>
                    )}
                </div>
            </motion.div>
        </main>
    );
}
