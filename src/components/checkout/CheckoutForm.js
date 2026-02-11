"use client";

import { useState, useEffect } from "react";
import {
    CardElement,
    useStripe,
    useElements,
} from "@stripe/react-stripe-js";
import { motion } from "framer-motion";
import { ShieldCheck, CreditCard, Lock, Info } from "lucide-react";

export default function CheckoutForm({ amount, itemName }) {
    const stripe = useStripe();
    const elements = useElements();
    const [error, setError] = useState(null);
    const [processing, setProcessing] = useState(false);
    const [succeeded, setSucceeded] = useState(false);
    const [clientSecret, setClientSecret] = useState("");
    const [isDemo, setIsDemo] = useState(false);

    useEffect(() => {
        fetch("/api/create-payment-intent", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ amount, itemName }),
        })
            .then((res) => res.json())
            .then((data) => {
                setClientSecret(data.clientSecret);
                if (data.isDemo) setIsDemo(true);
            });
    }, [amount, itemName]);

    const handleSubmit = async (ev) => {
        ev.preventDefault();
        setProcessing(true);

        if (isDemo) {
            // Simulate successful payment in demo mode
            setTimeout(() => {
                setProcessing(false);
                setSucceeded(true);
            }, 1500);
            return;
        }

        const payload = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: elements.getElement(CardElement),
            },
        });

        if (payload.error) {
            setError(`Pagamento falhou: ${payload.error.message}`);
            setProcessing(false);
        } else {
            setError(null);
            setProcessing(false);
            setSucceeded(true);
        }
    };

    const cardStyle = {
        style: {
            base: {
                color: "#fff",
                fontFamily: "Inter, sans-serif",
                fontSmoothing: "antialiased",
                fontSize: "16px",
                "::placeholder": {
                    color: "rgba(255, 255, 255, 0.4)",
                },
            },
            invalid: {
                color: "#ff0055",
                iconColor: "#ff0055",
            },
        },
    };

    if (succeeded) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center p-8 bg-black/40 backdrop-blur-xl border border-primary/30 rounded-3xl"
            >
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShieldCheck className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
                    Pagamento Confirmado
                </h2>
                <p className="text-zinc-400">Obrigado pela confiança. Nossa equipe entrará em contato em breve.</p>
            </motion.div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-md">
            {isDemo && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center gap-3 text-amber-500 text-xs"
                >
                    <Info className="w-4 h-4 flex-shrink-0" />
                    <span><b>Preview Mode:</b> Stripe Keys não detectadas. Visualizando interface simulada.</span>
                </motion.div>
            )}

            <div className="glass-panel p-8 rounded-3xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl -z-10 group-hover:bg-primary/20 transition-all" />

                <div className="flex items-center gap-3 mb-8">
                    <div className="p-2 bg-primary/20 rounded-lg">
                        <CreditCard className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white leading-tight">{itemName}</h2>
                        <p className="text-zinc-400 text-sm">Escaneamento seguro via Stripe</p>
                    </div>
                    <div className="ml-auto text-2xl font-bold text-primary">
                        R$ {amount / 100}
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="p-4 bg-white/5 border border-white/10 rounded-xl focus-within:border-primary/50 transition-colors">
                        <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2 block">
                            Dados do Cartão
                        </label>
                        {isDemo ? (
                            <div className="py-2 text-zinc-500 italic text-sm">
                                4242 4242 4242 4242 (Simulado)
                            </div>
                        ) : (
                            <CardElement options={cardStyle} />
                        )}
                    </div>

                    {error && (
                        <div className="text-red-500 text-sm bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                            {error}
                        </div>
                    )}

                    <motion.button
                        disabled={processing || (!isDemo && (!stripe || !elements))}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-4 bg-primary text-black font-bold rounded-xl hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_4px_20px_rgba(0,255,38,0.2)] flex items-center justify-center gap-2"
                    >
                        {processing ? (
                            <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        ) : (
                            <>
                                <Lock className="w-4 h-4" />
                                {isDemo ? "Simular Pagamento" : "Pagar Agora"}
                            </>
                        )}
                    </motion.button>

                    <div className="flex items-center justify-center gap-4 pt-4 border-t border-white/5">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4 opacity-50 grayscale hover:grayscale-0 transition-all" alt="Visa" />
                        <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-6 opacity-50 grayscale hover:grayscale-0 transition-all" alt="Mastercard" />
                        <div className="h-4 w-px bg-white/10" />
                        <p className="text-[10px] text-zinc-600 font-medium tracking-tight">ENCRYPTED 256-BIT SSL</p>
                    </div>
                </div>
            </div>
        </form>
    );
}

