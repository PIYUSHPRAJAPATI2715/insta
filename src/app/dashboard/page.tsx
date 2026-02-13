"use client";

import { DashboardLayout } from "@/components/dashboard-layout";
import { motion } from "framer-motion";
import { TrendingUp, Zap, Package, Users } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

const stats = [
    { label: "Active Orders", value: "0", icon: Package, color: "text-blue-500" },
    { label: "Total Growth", value: "0", icon: TrendingUp, color: "text-green-500" },
    { label: "Account Score", value: "100%", icon: Zap, color: "text-indigo-500" },
];

export default function DashboardPage() {
    const [isAdmin, setIsAdmin] = useState(false);
    const [adminStats, setAdminStats] = useState({ totalProfit: 0 });
    const [orders, setOrders] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Fetch User Orders
                const res = await fetch("/api/orders");
                const data = await res.json();
                if (Array.isArray(data)) setOrders(data);

                // Get session to check for isAdmin flag
                const userRes = await fetch("/api/auth/session");
                const session = await userRes.json();

                if (session?.user?.isAdmin) {
                    setIsAdmin(true);
                    const adminRes = await fetch("/api/admin/stats");
                    const adminData = await adminRes.json();
                    if (!adminData.error) setAdminStats(adminData);
                }
            } catch (err) {
                console.error("Failed to fetch dashboard data");
            } finally {
                setIsLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    const totalGrowth = orders.reduce((acc, current) => acc + (current.quantity || 0), 0);

    const baseStats = [
        { label: "Total Orders", value: orders.length.toString(), icon: Package, color: "text-blue-500" },
        { label: "Total Growth", value: totalGrowth.toLocaleString(), icon: TrendingUp, color: "text-green-500" },
        { label: "Account Score", value: "100%", icon: Zap, color: "text-indigo-500" },
    ];

    const stats = isAdmin
        ? [...baseStats, { label: "Total Earnings", value: `₹${adminStats.totalProfit.toLocaleString()}`, icon: TrendingUp, color: "text-green-400" }]
        : baseStats;

    return (
        <DashboardLayout>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-10"
            >
                <header>
                    <h1 className="text-4xl font-black tracking-tighter mb-2">Account Overview</h1>
                    <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">Track your instant fame performance</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="bg-[#121217] rounded-3xl p-8 border border-white/5 flex items-center justify-between">
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-2">{stat.label}</p>
                                <p className="text-3xl font-black tracking-tighter">{stat.value}</p>
                            </div>
                            <div className={cn("p-4 bg-white/5 rounded-2xl", stat.color)}>
                                <stat.icon className="h-6 w-6" />
                            </div>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-[#121217] rounded-[2.5rem] p-10 border border-white/5">
                        <h2 className="text-xl font-black tracking-tight mb-6 flex items-center gap-3">
                            <Users className="h-5 w-5 text-indigo-500" /> Recent Activity
                        </h2>

                        {isLoading ? (
                            <div className="h-40 flex items-center justify-center">
                                <div className="h-6 w-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                            </div>
                        ) : orders.length > 0 ? (
                            <div className="space-y-4">
                                {orders.slice(0, 3).map((order) => (
                                    <div key={order.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                                        <div>
                                            <p className="text-xs font-black text-white">{order.serviceName}</p>
                                            <p className="text-[10px] font-bold text-gray-600 uppercase tracking-tighter">{order.quantity.toLocaleString()} Units • {new Date(order.createdAt).toLocaleDateString()}</p>
                                        </div>
                                        <div className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">Processing</div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-10 opacity-20 text-center">
                                <Package className="h-12 w-12 mb-4" />
                                <p className="text-[10px] font-black uppercase tracking-widest">No active growth orders</p>
                            </div>
                        )}
                        <Link
                            href="/dashboard/new-order"
                            className="block w-full text-center mt-6 py-4 bg-white/5 hover:bg-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all"
                        >
                            Place New Order
                        </Link>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-[2.5rem] p-10 shadow-2xl shadow-indigo-600/20 text-white flex flex-col justify-between">
                        <div>
                            <h2 className="text-2xl font-black tracking-tight mb-4">Low Balance?</h2>
                            <p className="text-indigo-100 font-bold text-sm leading-relaxed mb-8">
                                Top up your wallet to continue your celebrity growth journey without any interruptions.
                            </p>
                        </div>
                        <Link
                            href="/dashboard/add-funds"
                            className="inline-flex items-center justify-center gap-2 bg-white text-black rounded-2xl py-4 font-black text-xs uppercase tracking-widest hover:bg-gray-100 transition-all"
                        >
                            Add Funds Now
                        </Link>
                    </div>
                </div>
            </motion.div>
        </DashboardLayout>
    );
}
