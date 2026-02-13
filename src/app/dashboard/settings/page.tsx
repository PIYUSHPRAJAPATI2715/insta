"use client";

import { DashboardLayout } from "@/components/dashboard-layout";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Mail, Shield, Bell, Key, Save, AlertCircle } from "lucide-react";
import { useSession } from "next-auth/react";

export default function SettingsPage() {
    const { data: session } = useSession();
    const [user, setUser] = useState<any>(null);
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

    useEffect(() => {
        const userData = localStorage.getItem("myfame_user");
        if (userData) {
            setUser(JSON.parse(userData));
        } else if (session?.user) {
            setUser({ email: session.user.email, name: session.user.name });
        }
    }, [session]);

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            setMessage({ type: "success", text: "Settings updated successfully (Simulated)" });
            setTimeout(() => setMessage(null), 3000);
        }, 1000);
    };

    return (
        <DashboardLayout>
            <div className="max-w-4xl mx-auto">
                <header className="mb-8 md:mb-12">
                    <h1 className="text-3xl md:text-4xl font-black tracking-tighter mb-2">Settings</h1>
                    <p className="text-gray-500 font-bold uppercase text-[9px] md:text-[10px] tracking-widest leading-loose">Manage your digital identity and account security</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Navigation Sidebar for Settings (Internal) */}
                    <div className="md:col-span-1 flex md:flex-col gap-2 overflow-x-auto pb-4 md:pb-0 no-scrollbar">
                        {[
                            { label: "Profile Info", icon: User, active: true },
                            { label: "Security", icon: Shield, active: false },
                            { label: "Notifications", icon: Bell, active: false },
                            { label: "API Access", icon: Key, active: false },
                        ].map((item, idx) => (
                            <button
                                key={idx}
                                className={`flex-shrink-0 md:w-full flex items-center gap-3 px-6 py-4 rounded-xl font-black text-[9px] md:text-[10px] uppercase tracking-widest transition-all ${item.active
                                    ? "bg-white/5 text-white border border-white/10"
                                    : "text-gray-500 hover:text-gray-300 hover:bg-white/2"
                                    }`}
                            >
                                <item.icon className="h-4 w-4" />
                                <span className="whitespace-nowrap">{item.label}</span>
                            </button>
                        ))}
                    </div>

                    {/* Main Settings Form */}
                    <div className="md:col-span-2 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-[#121217] rounded-[2rem] md:rounded-[2.5rem] border border-white/5 p-6 md:p-10 space-y-8"
                        >
                            <div className="flex items-center gap-4 mb-2">
                                <div className="p-3 bg-indigo-600/10 rounded-2xl border border-indigo-500/20">
                                    <User className="h-5 w-5 md:h-6 md:w-6 text-indigo-500" />
                                </div>
                                <h2 className="text-lg md:text-xl font-black tracking-tight">Account Profile</h2>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-indigo-500 ml-1">Account ID</label>
                                    <input
                                        type="text"
                                        readOnly
                                        value={user?.email ? user.email.split("@")[0].toUpperCase() : "..."}
                                        className="w-full bg-black border border-white/5 rounded-2xl py-4 px-6 text-sm font-bold text-gray-500 outline-none cursor-not-allowed"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-indigo-500 ml-1">Email Address</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                                            <Mail className="h-4 w-4 text-gray-600" />
                                        </div>
                                        <input
                                            type="email"
                                            readOnly
                                            value={user?.email || "..."}
                                            className="w-full bg-black border border-white/5 rounded-2xl py-4 pl-14 pr-6 text-sm font-bold text-gray-400 outline-none cursor-not-allowed"
                                        />
                                    </div>
                                    <p className="text-[9px] font-bold text-gray-600 uppercase tracking-tighter mt-2 ml-1 flex items-center gap-1">
                                        <AlertCircle className="h-3 w-3" /> Email cannot be changed directly for security
                                    </p>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-indigo-500 ml-1">Display Name</label>
                                    <input
                                        type="text"
                                        placeholder="Add your name"
                                        defaultValue={user?.name || ""}
                                        className="w-full bg-black border border-white/10 rounded-2xl py-4 px-6 text-sm font-bold focus:border-indigo-500 transition-all outline-none"
                                    />
                                </div>
                            </div>

                            <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                                <div>
                                    {message && (
                                        <span className={`text-[10px] font-black uppercase tracking-widest ${message.type === "success" ? "text-green-500" : "text-red-500"
                                            }`}>
                                            {message.text}
                                        </span>
                                    )}
                                </div>
                                <button
                                    onClick={handleSave}
                                    disabled={isSaving}
                                    className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center gap-2 shadow-xl shadow-indigo-600/20 disabled:opacity-50"
                                >
                                    {isSaving ? "SAVING..." : "SAVE CHANGES"} <Save className="h-4 w-4" />
                                </button>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-indigo-600/5 rounded-[2.5rem] border border-indigo-500/10 p-10"
                        >
                            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-indigo-400 mb-4">Support & Help</h3>
                            <p className="text-xs font-bold text-gray-500 mb-6 leading-relaxed">
                                Need to delete your account or have specific requests? Contact our priority support team for immediate assistance.
                            </p>
                            <button className="text-white font-black text-[10px] uppercase tracking-widest border-b-2 border-indigo-500 pb-1 hover:text-indigo-400 transition-colors">
                                Open Support Ticket
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
