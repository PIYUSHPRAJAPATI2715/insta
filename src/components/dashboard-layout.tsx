"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
    BarChart3,
    Wallet,
    PlusCircle,
    History,
    User,
    LogOut,
    Zap,
    Menu,
    X
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const sidebarLinks = [
    { label: "Dashboard", href: "/dashboard", icon: BarChart3 },
    { label: "New Order", href: "/dashboard/new-order", icon: PlusCircle },
    { label: "Add Funds", href: "/dashboard/add-funds", icon: Wallet },
    { label: "Order History", href: "/dashboard/orders", icon: History },
    { label: "Settings", href: "/dashboard/settings", icon: User },
];

export function DashboardLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [user, setUser] = useState<any>(null);
    const [balance, setBalance] = useState<number | null>(null);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        const fetchBalance = async () => {
            try {
                const res = await fetch("/api/wallet");
                const data = await res.json();
                if (!data.error) setBalance(data.balance);
            } catch (err) {
                console.error("Failed to fetch balance");
            }
        };
        fetchBalance();

        // Listen for balance updates (optional optimization)
        const interval = setInterval(fetchBalance, 10000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const userData = localStorage.getItem("myfame_user");
        // const balanceData = localStorage.getItem("myfame_balance"); // Removed as balance is now fetched from API

        if (!userData) {
            router.push("/auth/login");
        } else {
            setUser(JSON.parse(userData));
        }
    }, [router, pathname]);

    const handleLogout = () => {
        localStorage.removeItem("myfame_user");
        router.push("/auth/login");
    };

    if (!user) return null;

    return (
        <div className="min-h-screen bg-[#09090b] text-white flex">
            {/* Mobile Bar */}
            <div className="lg:hidden fixed top-0 w-full h-16 bg-[#0c0c0e] border-b border-white/5 z-50 flex items-center justify-between px-6">
                <Link href="/dashboard" className="flex items-center gap-2">
                    <div className="bg-indigo-600 p-1.5 rounded-lg">
                        <Zap className="h-4 w-4 text-white fill-current" />
                    </div>
                    <span className="font-black text-xl tracking-tighter">MYFAME</span>
                </Link>
                <button onClick={() => setIsSidebarOpen(true)}>
                    <Menu className="h-6 w-6 text-gray-400" />
                </button>
            </div>

            {/* Sidebar Desktop */}
            <aside className="hidden lg:flex flex-col w-72 bg-[#0c0c0e] border-r border-white/5 h-screen sticky top-0">
                <div className="p-8">
                    <Link href="/dashboard" className="flex items-center gap-2 mb-12">
                        <div className="bg-indigo-600 p-2 rounded-lg">
                            <Zap className="h-5 w-5 text-white fill-current" />
                        </div>
                        <span className="font-black text-2xl tracking-tighter">MYFAME</span>
                    </Link>

                    <div className="bg-gradient-to-br from-indigo-600/20 to-blue-600/10 rounded-2xl p-6 border border-indigo-500/20 mb-10">
                        <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-2">Wallet Balance</p>
                        <p className="text-3xl font-black tracking-tighter">
                            {balance === null ? "..." : `₹${balance}`}
                        </p>
                    </div>

                    <nav className="space-y-2">
                        {sidebarLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "flex items-center gap-3 px-6 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all",
                                    pathname === link.href
                                        ? "bg-indigo-600 text-white shadow-xl shadow-indigo-600/20"
                                        : "text-gray-500 hover:text-white hover:bg-white/5"
                                )}
                            >
                                <link.icon className="h-4 w-4" />
                                {link.label}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="mt-auto p-8 border-t border-white/5">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-6 py-4 text-gray-500 hover:text-red-400 font-black text-[10px] uppercase tracking-widest transition-colors"
                    >
                        <LogOut className="h-4 w-4" /> Log Out
                    </button>
                </div>
            </aside>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsSidebarOpen(false)}
                            className="fixed inset-0 bg-black/80 z-[60] lg:hidden"
                        />
                        <motion.aside
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            className="fixed inset-y-0 left-0 w-[280px] bg-[#0c0c0e] z-[70] lg:hidden flex flex-col"
                        >
                            <div className="p-8">
                                <div className="flex justify-between items-center mb-10">
                                    <div className="flex items-center gap-2">
                                        <div className="bg-indigo-600 p-1.5 rounded-lg">
                                            <Zap className="h-4 w-4 text-white fill-current" />
                                        </div>
                                        <span className="font-black text-xl tracking-tighter">MYFAME</span>
                                    </div>
                                    <button onClick={() => setIsSidebarOpen(false)}><X className="h-6 w-6 text-gray-500" /></button>
                                </div>

                                <div className="bg-gradient-to-br from-indigo-600/20 to-blue-600/10 rounded-2xl p-6 border border-indigo-500/20 mb-8">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-indigo-400 mb-2">Wallet Balance</p>
                                    <p className="text-3xl font-black tracking-tighter">
                                        {balance === null ? "..." : `₹${balance}`}
                                    </p>
                                </div>

                                <nav className="space-y-1">
                                    {sidebarLinks.map((link) => (
                                        <Link
                                            key={link.href}
                                            href={link.href}
                                            onClick={() => setIsSidebarOpen(false)}
                                            className={cn(
                                                "flex items-center gap-3 px-6 py-4 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all",
                                                pathname === link.href ? "bg-indigo-600 text-white" : "text-gray-500"
                                            )}
                                        >
                                            <link.icon className="h-4 w-4" />
                                            {link.label}
                                        </Link>
                                    ))}
                                </nav>
                            </div>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <main className="flex-1 w-full lg:p-10 p-6 pt-24 lg:pt-10 overflow-x-hidden">
                {children}
            </main>
        </div>
    );
}
