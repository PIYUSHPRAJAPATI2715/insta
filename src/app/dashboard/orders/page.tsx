"use client";

import { DashboardLayout } from "@/components/dashboard-layout";
import { processSMMOrder, getSMMServices, saveOrderHistory, syncOrderStatus } from "@/app/actions/smm-actions";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Package, ExternalLink, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface Order {
    id: string | number;
    serviceName: string;
    link: string;
    quantity: number;
    amount: number;
    status: string;
    charge?: number;
    startCount?: number;
    remains?: number;
    createdAt: string;
}

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await fetch("/api/orders");
                const data = await res.json();
                if (Array.isArray(data)) {
                    setOrders(data);
                }
            } catch (err) {
                console.error("Failed to fetch orders");
            } finally {
                setIsLoading(false);
            }
        };
        fetchOrders();
    }, []);

    useEffect(() => {
        if (orders.length === 0) return;

        const syncAll = async () => {
            const needsSync = orders.filter(o =>
                o.status !== "Success" &&
                o.status !== "Failed" &&
                o.status !== "Canceled"
            );

            if (needsSync.length === 0) return;

            for (const order of needsSync) {
                const res = await syncOrderStatus(Number(order.id));
                if (res.success && res.status !== order.status) {
                    setOrders(prev => prev.map(o => o.id === order.id ? { ...o, status: res.status! } : o));
                }
            }
        };

        syncAll();
        const interval = setInterval(syncAll, 15000); // Check every 15s
        return () => clearInterval(interval);
    }, [orders.length]);

    return (
        <DashboardLayout>
            <div className="max-w-6xl mx-auto">
                <header className="mb-12">
                    <h1 className="text-4xl font-black tracking-tighter mb-2">Order History</h1>
                    <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">Track your growth requests in real-time</p>
                </header>

                <div className="bg-[#121217] rounded-[2.5rem] border border-white/5 overflow-hidden">
                    {isLoading ? (
                        <div className="py-20 flex flex-col items-center justify-center gap-4">
                            <div className="h-10 w-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                            <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Retrieving node data...</p>
                        </div>
                    ) : orders.length > 0 ? (
                        <div className="w-full">
                            {/* Desktop Table */}
                            <div className="hidden md:block overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-white/5">
                                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500">Order & Date</th>
                                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500">Service</th>
                                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500">Charge</th>
                                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500 text-center">Start</th>
                                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500 text-center">Qty</th>
                                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500 text-center">Remains</th>
                                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500 text-center">Done</th>
                                            <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-500 text-right">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {orders.map((order, idx) => (
                                            <motion.tr
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: idx * 0.05 }}
                                                key={order.id}
                                                className="hover:bg-white/[0.02] transition-colors group"
                                            >
                                                <td className="px-8 py-6">
                                                    <div className="flex flex-col">
                                                        <span className="text-sm font-black text-white">#{order.id}</span>
                                                        <span className="text-[9px] font-bold text-gray-600 uppercase tracking-tighter">
                                                            {new Date(order.createdAt).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <div className="flex flex-col gap-1">
                                                        <span className="text-xs font-bold text-gray-400 group-hover:text-indigo-400 transition-colors">
                                                            {order.serviceName}
                                                        </span>
                                                        <a
                                                            href={order.link}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-1 text-[8px] font-black text-indigo-500 hover:underline uppercase tracking-widest"
                                                        >
                                                            Target Link <ExternalLink className="h-2 w-2" />
                                                        </a>
                                                    </div>
                                                </td>

                                                <td className="px-8 py-6 text-sm font-black text-green-500">
                                                    ₹{order.amount}
                                                </td>
                                                <td className="px-8 py-6 text-center text-sm font-black text-gray-400">
                                                    {order.startCount !== undefined ? order.startCount.toLocaleString() : "-"}
                                                </td>
                                                <td className="px-8 py-6 text-center text-sm font-black text-white">
                                                    {order.quantity.toLocaleString()}
                                                </td>
                                                <td className="px-8 py-6 text-center text-sm font-black text-blue-400">
                                                    {order.remains !== undefined ? order.remains.toLocaleString() : "-"}
                                                </td>
                                                <td className="px-8 py-6 text-center text-sm font-black text-indigo-400">
                                                    {(order.remains !== undefined) ?
                                                        (order.quantity - order.remains).toLocaleString() :
                                                        order.status === "Success" ? order.quantity.toLocaleString() : "0"}
                                                </td>
                                                <td className="px-8 py-6 text-right">
                                                    <div className={cn(
                                                        "inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[8px] font-black uppercase tracking-[0.2em]",
                                                        order.status === "Success" ? "bg-green-500/10 border-green-500/20 text-green-500" :
                                                            order.status === "Failed" ? "bg-red-500/10 border-red-500/20 text-red-500" :
                                                                "bg-indigo-500/10 border-indigo-500/20 text-indigo-500"
                                                    )}>
                                                        <Clock className="h-3 w-3" />
                                                        <span>{order.status}</span>
                                                    </div>
                                                </td>
                                            </motion.tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile Card List */}
                            <div className="md:hidden divide-y divide-white/5">
                                {orders.map((order, idx) => (
                                    <motion.div
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.05 }}
                                        key={order.id}
                                        className="p-6 space-y-4"
                                    >
                                        <div className="flex justify-between items-start">
                                            <div className="flex flex-col">
                                                <span className="text-sm font-black text-white">#{order.id}</span>
                                                <span className="text-[9px] font-bold text-gray-600 uppercase tracking-tighter">
                                                    {new Date(order.createdAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <div className={cn(
                                                "inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[8px] font-black uppercase tracking-[0.2em]",
                                                order.status === "Success" ? "bg-green-500/10 border-green-500/20 text-green-500" :
                                                    order.status === "Failed" ? "bg-red-500/10 border-red-500/20 text-red-500" :
                                                        "bg-indigo-500/10 border-indigo-500/20 text-indigo-500"
                                            )}>
                                                <span>{order.status}</span>
                                            </div>
                                        </div>

                                        <div className="space-y-1">
                                            <p className="text-xs font-bold text-gray-300">{order.serviceName}</p>
                                            <a
                                                href={order.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1 text-[8px] font-black text-indigo-500 uppercase tracking-widest underline"
                                            >
                                                View Target <ExternalLink className="h-2 w-2" />
                                            </a>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4 pt-2">
                                            <div className="bg-black/20 p-3 rounded-xl border border-white/5">
                                                <p className="text-[8px] font-black text-gray-600 uppercase mb-1">Charge</p>
                                                <p className="text-sm font-black text-green-500">₹{order.amount}</p>
                                            </div>
                                            <div className="bg-black/20 p-3 rounded-xl border border-white/5">
                                                <p className="text-[8px] font-black text-gray-600 uppercase mb-1">Quantity</p>
                                                <p className="text-sm font-black text-white">{order.quantity.toLocaleString()}</p>
                                            </div>
                                            <div className="bg-black/20 p-3 rounded-xl border border-white/5">
                                                <p className="text-[8px] font-black text-gray-600 uppercase mb-1">Start / Remains</p>
                                                <p className="text-sm font-black text-gray-400">
                                                    {order.startCount !== undefined ? order.startCount.toLocaleString() : "-"} / {order.remains !== undefined ? order.remains.toLocaleString() : "-"}
                                                </p>
                                            </div>
                                            <div className="bg-black/20 p-3 rounded-xl border border-indigo-500/20">
                                                <p className="text-[8px] font-black text-indigo-400 uppercase mb-1">Fulfillment (Done)</p>
                                                <p className="text-sm font-black text-indigo-400">
                                                    {(order.remains !== undefined) ?
                                                        (order.quantity - order.remains).toLocaleString() :
                                                        order.status === "Success" ? order.quantity.toLocaleString() : "0"}
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="py-20 flex flex-col items-center justify-center text-center px-10">
                            <div className="bg-indigo-600/10 p-6 rounded-full border border-indigo-500/20 mb-6">
                                <Package className="h-10 w-10 text-indigo-500" />
                            </div>
                            <h2 className="text-2xl font-black tracking-tighter mb-2 text-white">No active growth orders</h2>
                            <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mb-10">You haven't requested any digital dominance protocols yet</p>
                            <a
                                href="/dashboard/new-order"
                                className="px-10 py-5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-black text-xs uppercase tracking-[0.3em] transition-all shadow-xl shadow-indigo-600/20"
                            >
                                Start Growing Now
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </DashboardLayout>
    );
}
