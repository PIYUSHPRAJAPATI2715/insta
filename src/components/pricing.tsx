"use client";

import { Check, Users, Heart, Eye, Star } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

const services = [
    {
        id: "followers",
        name: "Genuin Followers",
        icon: Users,
        description: "High quality real profile followers",
        packages: [
            { count: 100, price: 99, currency: "INR" },
            { count: 500, price: 399, currency: "INR", popular: true },
            { count: 1000, price: 749, currency: "INR" },
            { count: 5000, price: 3499, currency: "INR" },
        ]
    },
    {
        id: "likes",
        name: "Genuin Likes",
        icon: Heart,
        description: "Instant engagement from real users",
        packages: [
            { count: 100, price: 49, currency: "INR" },
            { count: 500, price: 199, currency: "INR" },
            { count: 1000, price: 349, currency: "INR", popular: true },
            { count: 5000, price: 1499, currency: "INR" },
        ]
    },
    {
        id: "views",
        name: "Genuin Views",
        icon: Eye,
        description: "Boost your video and reel reach",
        packages: [
            { count: 500, price: 29, currency: "INR" },
            { count: 1000, price: 49, currency: "INR" },
            { count: 5000, price: 199, currency: "INR", popular: true },
            { count: 10000, price: 349, currency: "INR" },
        ]
    }
];

export function Pricing() {
    const [activeTab, setActiveTab] = useState("followers");
    const activeService = services.find(s => s.id === activeTab) || services[0];

    return (
        <section id="pricing" className="py-32 bg-[#09090b]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tighter">Choose Your Boost</h2>
                    <p className="text-gray-500 font-bold">Select a package to start your journey to fame</p>

                    <div className="inline-flex bg-[#121217] p-1.5 rounded-2xl mt-10 border border-white/5">
                        {services.map((service) => (
                            <button
                                key={service.id}
                                onClick={() => setActiveTab(service.id)}
                                className={cn(
                                    "flex items-center gap-2 px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all",
                                    activeTab === service.id
                                        ? "bg-indigo-600 text-white shadow-xl shadow-indigo-600/20"
                                        : "text-gray-500 hover:text-white"
                                )}
                            >
                                <service.icon className="h-4 w-4" />
                                {service.name.split(' ')[1]}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {activeService.packages.map((pkg, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className={cn(
                                "group relative p-8 rounded-[2rem] border transition-all duration-500 overflow-hidden",
                                pkg.popular
                                    ? "bg-indigo-600/10 border-indigo-500/50 shadow-2xl shadow-indigo-500/10"
                                    : "bg-[#121217] border-white/5 hover:border-indigo-500/30"
                            )}
                        >
                            {pkg.popular && (
                                <div className="absolute top-0 right-0 p-4">
                                    <Star className="h-6 w-6 text-indigo-500 fill-current" />
                                </div>
                            )}

                            <div className="mb-10 text-center">
                                <span className="block text-5xl font-black tracking-tighter mb-1">{pkg.count}</span>
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500">
                                    {activeService.name}
                                </span>
                            </div>

                            <div className="flex justify-center items-baseline gap-1 mb-10">
                                <span className="text-sm font-black opacity-50">₹</span>
                                <span className="text-4xl font-black tracking-tighter">{pkg.price}</span>
                            </div>

                            <div className="space-y-4 mb-10">
                                <div className="flex items-center gap-3 text-[11px] font-black uppercase tracking-widest text-gray-400">
                                    <Check className="h-3 w-3 text-indigo-500" /> High Retention
                                </div>
                                <div className="flex items-center gap-3 text-[11px] font-black uppercase tracking-widest text-gray-400">
                                    <Check className="h-3 w-3 text-indigo-500" /> Instant Start
                                </div>
                                <div className="flex items-center gap-3 text-[11px] font-black uppercase tracking-widest text-gray-400">
                                    <Check className="h-3 w-3 text-indigo-500" /> No Password
                                </div>
                            </div>

                            <Link
                                href={`/checkout?service=${activeService.name}&count=${pkg.count}&price=${pkg.price}`}
                                className={cn(
                                    "block w-full py-4 rounded-xl font-black text-xs uppercase tracking-[0.2em] text-center transition-all",
                                    pkg.popular
                                        ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl shadow-indigo-600/20"
                                        : "bg-white text-black hover:bg-gray-200"
                                )}
                            >
                                Buy Now
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
