import { NextResponse } from "next/server";
import Razorpay from "razorpay";

export async function POST(req: Request) {
    const key_id = process.env.RAZORPAY_KEY_ID?.trim();
    const key_secret = process.env.RAZORPAY_KEY_SECRET?.trim();

    if (!key_id || !key_secret) {
        return NextResponse.json({
            error: "Environment variables missing",
            details: `ID: ${!!key_id}, Secret: ${!!key_secret}`
        }, { status: 500 });
    }

    const razorpay = new Razorpay({
        key_id: key_id,
        key_secret: key_secret,
    });

    try {
        const { amount } = await req.json();

        if (!amount || amount < 1) {
            return NextResponse.json({ error: "Invalid amount" }, { status: 400 });
        }

        const options = {
            amount: Math.round(amount * 100), // Razorpay expects paise
            currency: "INR",
            receipt: `rcpt_${Math.random().toString(36).substring(7)}`,
        };

        const order = await razorpay.orders.create(options);

        return NextResponse.json({
            id: order.id,
            amount: order.amount,
            currency: order.currency,
            key: key_id
        });
    } catch (error: any) {
        console.error("RAZORPAY FULL ERROR:", error);
        return NextResponse.json({
            error: "Razorpay order creation failed",
            details: error.message || error.description || JSON.stringify(error),
            code: error.code || "UNKNOWN",
            suggest: "Check if your Razorpay keys are generated for the LIVE environment."
        }, { status: 500 });
    }
}
