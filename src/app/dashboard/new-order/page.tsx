"use client";

import { DashboardLayout } from "@/components/dashboard-layout";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Users, Heart, Play, ShoppingCart, AlertCircle, CheckCircle2, ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { processSMMOrder, getSMMServices, saveOrderHistory } from "@/app/actions/smm-actions";
import { calculateUnitsForAmount } from "@/lib/pricing";

interface SMMService {
    service: string;
    name: string;
    rate: string;
    min: string;
    max: string;
    category: string;
}

export default function NewOrderPage() {
    const [services, setServices] = useState<SMMService[]>([]);
    const [filteredServices, setFilteredServices] = useState<SMMService[]>([]);
    const [activeCategory, setActiveCategory] = useState("Followers");
    const [selectedService, setSelectedService] = useState<SMMService | null>(null);
    const [link, setLink] = useState("");
    const [amount, setAmount] = useState("100");
    const [balance, setBalance] = useState(0);
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderId, setOrderId] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchBalance = async () => {
            const res = await fetch("/api/wallet");
            const data = await res.json();
            if (!data.error) setBalance(data.balance);
        };
        fetchBalance();

        const fetchServices = async () => {
            const res = await getSMMServices();
            if (res.success && Array.isArray(res.services)) {
                const s = res.services as SMMService[];
                setServices(s);
                // Initial filter
                const followers = s.filter(i => i.name.toLowerCase().includes("follower") || i.category.toLowerCase().includes("follower"));
                setFilteredServices(followers);
                if (followers.length > 0) setSelectedService(followers[0]);
            } else {
                setError(res.error || "Could not fetch services from panel.");
            }
            setIsLoading(false);
        };
        fetchServices();
    }, []);

    useEffect(() => {
        let filtered = services.filter(s => {
            const matchesCategory = s.name.toLowerCase().includes(activeCategory.toLowerCase().slice(0, -1)) ||
                s.category.toLowerCase().includes(activeCategory.toLowerCase().slice(0, -1));
            const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesSearch;
        });
        setFilteredServices(filtered);
        if (filtered.length > 0 && (!selectedService || !filtered.find(f => f.service === selectedService.service))) {
            setSelectedService(filtered[0]);
        }
    }, [activeCategory, searchTerm, services]);

    const totalUnits = selectedService ? calculateUnitsForAmount(parseInt(amount || "0"), parseFloat(selectedService.rate)) : 0;

    const handlePlaceOrder = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setOrderId(null);

        if (!selectedService) return setError("Please select a service");
        const payAmount = parseInt(amount || "0");

        const instagramRegex = /^(https?:\/\/)?(www\.)?instagram\.com\/[a-zA-Z0-9._]+\/?/i;
        if (!instagramRegex.test(link)) return setError("Please enter a valid Instagram profile or post link");

        if (payAmount > balance) return setError("Insufficient funds. Please top up your wallet.");
        if (payAmount < 10) return setError("Minimum growth order is ₹10");

        if (totalUnits < parseInt(selectedService.min)) return setError(`Minimum quantity for this service is ${selectedService.min}`);
        if (totalUnits > parseInt(selectedService.max)) return setError(`Maximum quantity for this service is ${selectedService.max}`);

        setIsProcessing(true);

        try {
            const result = await processSMMOrder(parseInt(selectedService.service), link, totalUnits);

            if (result.success) {
                // Deduct from Server Wallet
                await fetch("/api/wallet", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ amount: payAmount, type: "spend" }),
                });

                // Update local state for immediate feedback
                setBalance(prev => (prev || 0) - payAmount);
                setOrderId(result.orderId || 12345);

                // Save to Persistent History
                await saveOrderHistory({
                    id: result.orderId || 12345,
                    serviceName: selectedService.name,
                    link: link,
                    quantity: totalUnits,
                    amount: payAmount
                });

                setLink("");
            } else {
                setError(result.error || "Fulfillment failed.");
            }
        } catch (err) {
            setError("The network node failed to fulfill. Your balance has NOT been charged.");
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <DashboardLayout>
            <div className="max-w-6xl mx-auto">
                <header className="mb-8 md:mb-12">
                    <h1 className="text-3xl md:text-4xl font-black tracking-tighter mb-2">New Growth Order</h1>
                    <p className="text-gray-500 font-bold uppercase text-[9px] md:text-[10px] tracking-widest leading-loose">Select your weapon for digital dominance • Dynamic Panel Sync</p>
                </header>

                <div className="grid lg:grid-cols-12 gap-8 md:gap-10">
                    <div className="lg:col-span-8 space-y-8">
                        <div className="bg-[#121217] rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-10 border border-white/5 relative overflow-hidden">
                            {orderId && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="absolute inset-0 bg-indigo-600 z-50 flex flex-col items-center justify-center text-center p-10"
                                >
                                    <CheckCircle2 className="h-16 w-16 text-white mb-6" />
                                    <h2 className="text-4xl font-black tracking-tighter text-white mb-2">Order Confirmed!</h2>
                                    <p className="text-indigo-50 font-bold uppercase text-[10px] tracking-widest mb-8">Ref ID: #{orderId}</p>
                                    <button
                                        onClick={() => setOrderId(null)}
                                        className="px-10 py-4 bg-white text-black rounded-2xl font-black text-xs uppercase tracking-widest"
                                    >
                                        Place Another
                                    </button>
                                </motion.div>
                            )}

                            {isLoading ? (
                                <div className="py-20 flex flex-col items-center justify-center gap-4">
                                    <div className="h-10 w-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Syncing with Node Network...</p>
                                </div>
                            ) : (
                                <form onSubmit={handlePlaceOrder} className="space-y-8">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-indigo-500">Category</label>
                                        <div className="grid grid-cols-3 gap-2 md:gap-4">
                                            {["Followers", "Likes", "Views"].map((cat) => {
                                                const Icon = cat === "Followers" ? Users : cat === "Likes" ? Heart : Play;
                                                return (
                                                    <button
                                                        key={cat}
                                                        type="button"
                                                        onClick={() => setActiveCategory(cat)}
                                                        className={cn(
                                                            "flex flex-col items-center gap-2 md:gap-3 p-4 md:p-6 rounded-2xl border transition-all",
                                                            activeCategory === cat
                                                                ? "bg-indigo-600/10 border-indigo-500 text-white"
                                                                : "bg-black border-white/5 text-gray-500 hover:border-white/10"
                                                        )}
                                                    >
                                                        <Icon className="h-4 w-4 md:h-6 md:h-6" />
                                                        <span className="text-[7px] md:text-[8px] font-black uppercase tracking-widest text-center">{cat}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 md:gap-0">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-indigo-500">Select Service Variant</label>
                                            <div className="relative w-full md:w-40">
                                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3 w-3 text-gray-600" />
                                                <input
                                                    type="text"
                                                    value={searchTerm}
                                                    onChange={(e) => setSearchTerm(e.target.value)}
                                                    placeholder="Search..."
                                                    className="w-full bg-black border border-white/5 rounded-full py-2 md:py-1.5 pl-8 pr-4 text-[10px] focus:border-indigo-500 outline-none"
                                                />
                                            </div>
                                        </div>
                                        <div className="max-h-60 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                                            {filteredServices.length > 0 ? filteredServices.map((s) => (
                                                <div
                                                    key={s.service}
                                                    onClick={() => setSelectedService(s)}
                                                    className={cn(
                                                        "p-4 rounded-xl border cursor-pointer transition-all flex items-center justify-between group",
                                                        selectedService?.service === s.service
                                                            ? "bg-indigo-600/5 border-indigo-500/50"
                                                            : "bg-black/40 border-white/5 hover:border-white/10"
                                                    )}
                                                >
                                                    <div className="flex-1">
                                                        <p className={cn(
                                                            "text-[10px] font-bold mb-1 group-hover:text-white transition-colors",
                                                            selectedService?.service === s.service ? "text-white" : "text-gray-400"
                                                        )}>{s.name}</p>
                                                        <div className="flex gap-4 text-[8px] font-black uppercase tracking-tighter text-gray-600">
                                                            <span>MIN: {s.min}</span>
                                                            <span>MAX: {s.max}</span>
                                                        </div>
                                                    </div>
                                                    <div className={cn(
                                                        "h-4 w-4 rounded-full border-2 flex items-center justify-center transition-all",
                                                        selectedService?.service === s.service ? "border-indigo-500 bg-indigo-500" : "border-white/10"
                                                    )}>
                                                        {selectedService?.service === s.service && <div className="h-1.5 w-1.5 bg-white rounded-full" />}
                                                    </div>
                                                </div>
                                            )) : (
                                                <div className="p-10 text-center border border-dashed border-white/5 rounded-2xl text-gray-600 font-bold uppercase text-[10px] tracking-widest">
                                                    No specific services found. Check another category.
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4 md:gap-8">
                                        <div className="space-y-4">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-indigo-500">Budget (INR)</label>
                                            <div className="relative">
                                                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-gray-700">₹</span>
                                                <input
                                                    type="number"
                                                    required
                                                    value={amount}
                                                    onChange={(e) => setAmount(e.target.value)}
                                                    className="w-full bg-black border border-white/10 rounded-2xl py-5 md:py-6 pl-12 px-6 text-2xl md:text-3xl font-black tracking-tighter focus:border-indigo-500 transition-all outline-none"
                                                />
                                            </div>
                                        </div>

                                        <div className="p-6 md:p-8 bg-indigo-600/10 border border-indigo-500 rounded-[2rem] md:rounded-3xl text-center flex flex-col justify-center">
                                            <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-indigo-400 mb-1">Estimated Growth</p>
                                            <p className="text-3xl md:text-4xl font-black tracking-tighter">{totalUnits.toLocaleString()}</p>
                                            <p className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.2em] text-indigo-400 mt-1">{activeCategory}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-indigo-500">Instagram Profile or Post Link</label>
                                        <input
                                            type="text"
                                            required
                                            value={link}
                                            onChange={(e) => setLink(e.target.value)}
                                            className="w-full bg-black border border-white/10 rounded-2xl py-4 px-6 text-sm font-bold focus:border-indigo-500 transition-all outline-none"
                                            placeholder="https://instagram.com/p/..."
                                        />
                                    </div>

                                    {error && (
                                        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400">
                                            <AlertCircle className="h-5 w-5" />
                                            <p className="text-[10px] font-black uppercase tracking-widest">{error}</p>
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isProcessing}
                                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl py-6 font-black text-xs uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-3 shadow-2xl shadow-indigo-600/20 disabled:opacity-50"
                                    >
                                        {isProcessing ? "INITIALIZING PROTOCOL..." : `CONFIRM GROWTH ORDER (₹${amount})`}
                                        <ShoppingCart className="h-5 w-5" />
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>

                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-[#121217] rounded-3xl p-8 border border-white/5">
                            <h3 className="text-sm font-black uppercase tracking-widest mb-6 text-white">Order Summary</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-500">
                                    <span>Growth Credits</span>
                                    <span className="text-white">₹{amount}</span>
                                </div>
                                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-gray-500">
                                    <span>Protocol Fee</span>
                                    <span className="text-green-500">WAIVED</span>
                                </div>
                                <div className="h-px bg-white/5 my-4" />
                                <div className="p-4 bg-indigo-500/5 rounded-2xl">
                                    <p className="text-[8px] font-black uppercase tracking-widest text-indigo-400 mb-2">Network Protocol</p>
                                    <p className="text-[10px] font-bold text-gray-400 leading-relaxed italic">
                                        Fulfillment via verified global node network. High-retention delivery guaranteed through your selected service ID.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-indigo-500/10 to-transparent border border-white/5 rounded-3xl p-8">
                            <Zap className="h-6 w-6 text-indigo-500 mb-4" />
                            <p className="text-[10px] font-black uppercase tracking-widest leading-loose text-gray-400">
                                Orders are processed instantly through our high-speed node network. Profile must be **PUBLIC**.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
