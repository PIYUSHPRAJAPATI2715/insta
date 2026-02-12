"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";
import { ArrowLeft, Instagram, Shield, MessageSquare, Zap, BadgeCheck } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { processSMMOrder } from "@/app/actions/smm-actions";

function CheckoutContent() {
    const searchParams = useSearchParams();
    const service = searchParams.get("service") || "Followers";
    const count = searchParams.get("count") || "100";
    const price = searchParams.get("price") || "99";

    const [username, setUsername] = useState("");
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderResult, setOrderResult] = useState<{ success: boolean; message: string } | null>(null);
    const [orderRef, setOrderRef] = useState("");

    useEffect(() => {
        setOrderRef((Math.floor(Math.random() * 900000) + 100000).toString());
    }, []);

    const handleWhatsAppClick = () => {
        if (!username) {
            alert("Please enter your Instagram username");
            return;
        }
        const message = `Halo, I want to buy ${count} Instagram ${service} for username: @${username}. Price: ₹${price}`;
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/91XXXXXXXXXX?text=${encodedMessage}`, "_blank");
    };

    const handleAutomatedCheckout = async () => {
        if (!username) {
            alert("Please enter your Instagram username");
            return;
        }

        setIsProcessing(true);
        setOrderResult(null);

        try {
            const result = await processSMMOrder(service, `https://instagram.com/${username}`, parseInt(count));
            if (result.success) {
                setOrderResult({ success: true, message: `Direct Order Processed! ID: ${result.orderId}` });
            } else {
                setOrderResult({ success: false, message: result.error || "Automation failed. Please use WhatsApp." });
            }
        } catch (error) {
            setOrderResult({ success: false, message: "Server error occurred." });
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#09090b] text-white py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <Link href="/" className="inline-flex items-center text-xs font-black uppercase tracking-widest text-gray-500 hover:text-white mb-10 transition-colors">
                    <ArrowLeft className="h-4 w-4 mr-2" /> Return to Store
                </Link>

                <div className="grid lg:grid-cols-2 gap-10">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="space-y-8"
                    >
                        <div>
                            <h1 className="text-5xl font-black tracking-tighter mb-4 leading-none uppercase">Order <br />Ref No. <span className="text-indigo-500 italic">#{orderRef || "......"}</span></h1>
                            <p className="text-gray-500 font-bold">Review your growth package and proceed securely.</p>
                        </div>

                        <div className="bg-[#121217] rounded-[2rem] p-8 border border-white/5 space-y-6">
                            <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl">
                                <div className="flex items-center gap-3">
                                    <div className="bg-indigo-600 p-2 rounded-lg">
                                        <Zap className="h-4 w-4" />
                                    </div>
                                    <span className="font-black text-xs uppercase tracking-widest">{service}</span>
                                </div>
                                <span className="font-black text-xl tracking-tighter">{count}</span>
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-500">
                                    <span>Price</span>
                                    <span>₹{price}.00</span>
                                </div>
                                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-500">
                                    <span>Platform Fee</span>
                                    <span className="text-green-500">FREE</span>
                                </div>
                                <div className="border-t border-white/5 pt-4 flex justify-between items-center">
                                    <span className="font-black text-xl uppercase tracking-tighter">TOTAL</span>
                                    <span className="text-3xl font-black tracking-tighter text-indigo-500">₹{price}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 text-gray-500">
                            <Shield className="h-8 w-8 opacity-20" />
                            <p className="text-[10px] font-bold uppercase tracking-widest leading-relaxed">
                                Encrypted transaction. <br />Your data is 100% anonymous.
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="bg-[#121217] rounded-[2rem] p-8 border border-white/5 flex flex-col justify-center"
                    >
                        <div className="mb-10">
                            <label className="block text-[10px] font-black uppercase tracking-[0.3em] text-indigo-500 mb-4">Instagram Identity</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Instagram className="h-5 w-5 text-gray-600" />
                                </div>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 bg-black border border-white/10 rounded-2xl font-bold focus:border-indigo-500 transition-all outline-none"
                                    placeholder="Username (e.g. virat.kohli)"
                                />
                            </div>

                            {orderResult && (
                                <div className={cn(
                                    "mt-4 p-4 rounded-xl border flex items-start gap-3 animate-in fade-in slide-in-from-top-1",
                                    orderResult.success ? "bg-green-500/10 border-green-500/20 text-green-400" : "bg-red-500/10 border-red-500/20 text-red-400"
                                )}>
                                    <BadgeCheck className="h-5 w-5 shrink-0" />
                                    <p className="text-[10px] font-bold uppercase tracking-wider">
                                        {orderResult.message}
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="space-y-4">
                            <button
                                onClick={handleAutomatedCheckout}
                                disabled={isProcessing}
                                className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] shadow-2xl shadow-indigo-500/20 transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
                            >
                                {isProcessing ? "PROCESSING..." : "PROCESS DIRECT ORDER"}
                            </button>

                            <div className="relative py-4">
                                <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
                                <div className="relative flex justify-center text-[8px] font-black uppercase tracking-widest"><span className="bg-[#121217] px-2 text-gray-600">OR PAY VIA CHAT</span></div>
                            </div>

                            <button
                                onClick={handleWhatsAppClick}
                                className="w-full py-4 bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/20 rounded-2xl font-bold text-[10px] uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-3"
                            >
                                <MessageSquare className="h-4 w-4" /> Message Support
                            </button>
                        </div>

                        <div className="mt-8 flex flex-col gap-4 opacity-40">
                            <div className="h-px bg-white/10 w-full" />
                            <p className="text-center text-[9px] font-black uppercase tracking-[0.2em]">Automatic SMM Processing Enabled</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}

export default function CheckoutPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center font-black">SYNCING...</div>}>
            <CheckoutContent />
        </Suspense>
    );
}
