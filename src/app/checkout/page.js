"use client";

import { Suspense, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Elements } from "@stripe/react-stripe-js";
import getStripe from "@/lib/stripe";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import FuturisticGrid from "@/components/checkout/FuturisticGrid";
import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

function CheckoutContent() {
    const searchParams = useSearchParams();

    // Default values if params are missing
    const amount = parseInt(searchParams.get("amount")) || 10000; // Default R$ 100.00
    const item = searchParams.get("item") || "Solução Kakua";

    const appearance = {
        theme: 'night',
        variables: {
            colorPrimary: '#00ff26',
            colorBackground: '#050505',
            colorText: '#ffffff',
            colorDanger: '#df1b41',
            fontFamily: 'Inter, system-ui, sans-serif',
            spacingUnit: '4px',
            borderRadius: '8px',
        },
    };

    const stripePublishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;

    return (
        <main className="min-h-screen relative flex flex-col items-center justify-center p-6 bg-black overflow-hidden">
            <FuturisticGrid />
            <div className="noise-overlay" />

            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative z-20 w-full flex flex-col items-center"
            >
                {/* Branding */}
                <div className="mb-12">
                    <img src="/logo.png" alt="KAKUA" className="h-10 w-auto" />
                </div>

                {stripePublishableKey ? (
                    <Elements stripe={getStripe()} options={{ appearance }}>
                        <CheckoutForm amount={amount} itemName={item} />
                    </Elements>
                ) : (
                    /* Simple fallback wrapper for Demo Mode without Stripe provider */
                    <CheckoutForm amount={amount} itemName={item} />
                )}

                <p className="mt-12 text-zinc-600 text-xs text-center max-w-xs">
                    Ao pagar, você concorda com os termos de serviço da Kakua.
                    Seus dados de pagamento são protegidos por criptografia de ponta a ponta.
                </p>
            </motion.div>
        </main>
    );
}

export default function CheckoutPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-black flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
        }>
            <CheckoutContent />
        </Suspense>
    );
}
