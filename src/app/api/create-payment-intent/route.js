import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

export async function POST(req) {
    try {
        const { amount, itemName } = await req.json();

        // DEV/DEMO MODE: If No Secret Key, return fake secret to allow UI testing
        if (!stripe) {
            console.warn("STRIPE_SECRET_KEY is missing. Running in DEMO MODE.");
            return NextResponse.json({
                clientSecret: "pi_demo_secret_12345",
                isDemo: true
            });
        }

        // Create a PaymentIntent with the order amount and currency
        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount, // in cents
            currency: "brl",
            automatic_payment_methods: {
                enabled: true,
            },
            metadata: {
                itemName: itemName,
            }
        });

        return NextResponse.json({
            clientSecret: paymentIntent.client_secret,
        });
    } catch (error) {
        console.error("Stripe Error:", error);
        return NextResponse.json(
            { error: error.message },
            { status: 500 }
        );
    }
}
