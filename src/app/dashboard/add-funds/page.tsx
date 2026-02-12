"use client";

import { DashboardLayout } from "@/components/dashboard-layout";
import { useState } from "react";
import { motion } from "framer-motion";
import { Wallet, CheckCircle2, ChevronRight, CreditCard, Zap } from "lucide-react";
import { calculateCommissionSplits } from "@/lib/pricing";

export default function AddFundsPage() {
    const [amount, setAmount] = useState("");
    const [status, setStatus] = useState<"idle" | "processing" | "success">("idle");

    const initiateRazorpay = (orderData: any, payAmount: number) => {
        const options = {
            key: orderData.key,
            amount: orderData.amount,
            currency: orderData.currency,
            name: "MYFAME Growth",
            description: `Recharge for ₹${payAmount}`,
            order_id: orderData.id,
            handler: async function (response: any) {
                // Payment Successful -> Sync to Server
                try {
                    await fetch("/api/wallet", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ amount: payAmount, type: "deposit" }),
                    });
                    setStatus("success");
                    setTimeout(() => {
                        setStatus("idle");
                        setAmount("");
                        window.location.reload();
                    }, 3000);
                } catch (err) {
                    alert("Payment verified but wallet sync failed. Please contact support.");
                }
            },
            prefill: {
                name: "User",
                email: "user@example.com",
            },
            theme: {
                color: "#4f46e5",
            },
            modal: {
                ondismiss: function () {
                    setStatus("idle");
                }
            }
        };

        const rzp = new (window as any).Razorpay(options);
        rzp.open();
    };

    const handleAddFunds = async (e: React.FormEvent) => {
        e.preventDefault();
        const payAmount = parseInt(amount);
        if (!payAmount || payAmount < 10) return;

        setStatus("processing");

        try {
            // 1. Create Razorpay Order
            const res = await fetch("/api/razorpay/order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ amount: payAmount }),
            });
            const orderData = await res.json();

            if (orderData.error) {
                const detail = orderData.details || "";
                const suggest = orderData.suggest ? `\n\nSuggestion: ${orderData.suggest}` : "";
                throw new Error(`${orderData.error}: ${detail}${suggest}`);
            }

            // 2. Open Razorpay Checkout
            if (!(window as any).Razorpay) {
                const script = document.createElement("script");
                script.src = "https://checkout.razorpay.com/v1/checkout.js";
                script.async = true;
                script.onload = () => initiateRazorpay(orderData, payAmount);
                document.body.appendChild(script);
            } else {
                initiateRazorpay(orderData, payAmount);
            }
        } catch (err: any) {
            console.error(err);
            alert(`PAYMENT ERROR\n\n${err.message || "Unknown error"}`);
            setStatus("idle");
        }
    };

    const splits = calculateCommissionSplits(parseInt(amount || "0"));

    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto">
                <header className="mb-12">
                    <h1 className="text-4xl font-black tracking-tighter mb-2">Instant Recharge</h1>
                    <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">Razorpay Secure Protocol • Instant Credit</p>
                </header>

                <div className="grid lg:grid-cols-3 gap-10">
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-[#121217] rounded-[2.5rem] p-10 border border-white/5 relative overflow-hidden">
                            {status === "success" && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="absolute inset-0 bg-green-500 z-10 flex flex-col items-center justify-center text-center p-10"
                                >
                                    <CheckCircle2 className="h-16 w-16 text-white mb-6" />
                                    <h2 className="text-4xl font-black tracking-tighter text-white mb-2">Wallet Refilled!</h2>
                                    <p className="text-green-50 font-bold uppercase text-[10px] tracking-widest">₹{amount} added to your account</p>
                                </motion.div>
                            )}

                            <form onSubmit={handleAddFunds} className="space-y-8">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-indigo-500">Deposit Amount (INR)</label>
                                    <div className="relative">
                                        <span className="absolute left-6 top-1/2 -translate-y-1/2 text-3xl font-black text-gray-700">₹</span>
                                        <input
                                            type="number"
                                            required
                                            min="10"
                                            value={amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            className="w-full bg-black border border-white/10 rounded-[2rem] py-8 pl-14 pr-8 text-4xl font-black tracking-tighter focus:border-indigo-500 transition-all outline-none"
                                            placeholder="0.00"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    {[100, 500, 1000, 5000].map((val) => (
                                        <button
                                            key={val}
                                            type="button"
                                            onClick={() => setAmount(val.toString())}
                                            className="py-4 bg-white/5 rounded-2xl text-xs font-black hover:bg-white/10 transition-all border border-white/5"
                                        >
                                            + ₹{val}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    type="submit"
                                    disabled={status === "processing"}
                                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-[1.5rem] py-6 font-black text-xs uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-3 shadow-2xl shadow-indigo-600/20 disabled:opacity-50"
                                >
                                    {status === "processing" ? "CONNECTING RAZORPAY..." : "CONTINUE TO PAYMENT"}
                                    <CreditCard className="h-5 w-5" />
                                </button>
                            </form>
                        </div>

                        <div className="bg-indigo-600/5 rounded-2xl p-6 border border-indigo-500/10 flex items-start gap-4">
                            <Zap className="h-6 w-6 text-indigo-500 shrink-0" />
                            <p className="text-[10px] font-bold uppercase tracking-widest leading-loose text-indigo-400">
                                Official Razorpay Bridge. UPI, Cards & NetBanking Supported. <br />Balance reflects instantly after verification.
                            </p>
                        </div>
                    </div>

                    <aside className="space-y-6">
                        <div className="bg-[#121217] rounded-3xl p-8 border border-white/5">
                            <h3 className="text-sm font-black uppercase tracking-widest mb-6">Payment Summary</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between text-[10px] font-black text-gray-500 uppercase tracking-widest">
                                    <span>Deposit Amount</span>
                                    <span className="text-white">₹{amount || "0"}.00</span>
                                </div>
                                <div className="flex justify-between text-[10px] font-black text-gray-500 uppercase tracking-widest">
                                    <span>Taxes (GST)</span>
                                    <span className="text-green-500">INCLUSIVE</span>
                                </div>
                                <div className="h-px bg-white/5 my-4" />
                                <div className="flex justify-between items-center font-black">
                                    <span className="text-xs uppercase tracking-widest">Total Pay</span>
                                    <span className="text-2xl tracking-tighter text-indigo-500">₹{amount || "0"}</span>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </DashboardLayout>
    );
}
