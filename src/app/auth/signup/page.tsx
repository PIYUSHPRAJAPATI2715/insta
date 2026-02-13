"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Zap, ArrowRight, Lock, Mail, User, Chrome } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function SignupPage() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [showGoogleMock, setShowGoogleMock] = useState(false);

    const handleSignup = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            localStorage.setItem("piyushvirallab_user", JSON.stringify({ name, email }));
            if (!localStorage.getItem("piyushvirallab_balance")) {
                localStorage.setItem("piyushvirallab_balance", "500");
            }
            router.push("/dashboard");
        }, 1500);
    };

    const handleGoogleLogin = () => {
        setShowGoogleMock(true);
        setTimeout(() => {
            localStorage.setItem("piyushvirallab_user", JSON.stringify({ name: "Google User", email: "user@gmail.com" }));
            if (!localStorage.getItem("piyushvirallab_balance")) {
                localStorage.setItem("piyushvirallab_balance", "500");
            }
            router.push("/dashboard");
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-[#09090b] flex items-center justify-center p-6 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/10 blur-[120px] rounded-full" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md bg-[#121217] rounded-[2.5rem] border border-white/5 p-10 shadow-2xl relative z-10"
            >
                <div className="text-center mb-10">
                    <Link href="/" className="inline-flex items-center gap-2 mb-6">
                        <div className="bg-indigo-600 p-2 rounded-lg">
                            <Zap className="h-5 w-5 text-white fill-current" />
                        </div>
                        <span className="font-black text-2xl tracking-tighter uppercase">PIYUSH VIRAL LAB</span>
                    </Link>
                    <h1 className="text-3xl font-black tracking-tight mb-2">Create Account</h1>
                    <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">Start your journey to digital dominance</p>
                </div>

                <div className="space-y-4 mb-8">
                    <button
                        onClick={handleGoogleLogin}
                        className="w-full bg-white text-black rounded-2xl py-4 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-gray-200 transition-all"
                    >
                        <Chrome className="h-4 w-4" />
                        Sign up with Google
                    </button>
                    <div className="flex items-center gap-4 py-2">
                        <div className="h-px bg-white/5 flex-1" />
                        <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">OR EMAIL</span>
                        <div className="h-px bg-white/5 flex-1" />
                    </div>
                </div>

                <form onSubmit={handleSignup} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-indigo-500 ml-1">Full Name</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <User className="h-4 w-4 text-gray-600" />
                            </div>
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-black border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:border-indigo-500 transition-all outline-none"
                                placeholder="John Doe"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-indigo-500 ml-1">Email Address</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Mail className="h-4 w-4 text-gray-600" />
                            </div>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-black border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:border-indigo-500 transition-all outline-none"
                                placeholder="name@example.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-indigo-500 ml-1">Password</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <Lock className="h-4 w-4 text-gray-600" />
                            </div>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-black border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-bold focus:border-indigo-500 transition-all outline-none"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl py-5 font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 shadow-xl shadow-indigo-600/20 disabled:opacity-50"
                    >
                        {loading ? "CREATING ACCOUNT..." : "SIGN UP NOW"} <ArrowRight className="h-4 w-4" />
                    </button>
                </form>

                <div className="mt-10 text-center">
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
                        Already have an account? <Link href="/auth/login" className="text-indigo-500 hover:underline">Log In</Link>
                    </p>
                </div>
            </motion.div>

            {/* Google OAuth Mock Popup */}
            <AnimatePresence>
                {showGoogleMock && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] flex items-center justify-center p-6"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="bg-white rounded-2xl p-8 w-full max-w-sm text-black"
                        >
                            <div className="flex justify-center mb-6">
                                <svg className="h-8 w-8" viewBox="0 0 24 24">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                </svg>
                            </div>
                            <h2 className="text-xl font-bold text-center mb-2">Choose an account</h2>
                            <p className="text-gray-500 text-sm text-center mb-6">to continue to <span className="font-bold">Piyush Viral Lab</span></p>

                            <div className="space-y-2">
                                <div className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors border border-gray-100">
                                    <div className="h-8 w-8 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xs">U</div>
                                    <div>
                                        <p className="text-sm font-bold">User Name</p>
                                        <p className="text-xs text-gray-500">user@gmail.com</p>
                                    </div>
                                </div>
                                <div className="p-3 text-sm text-[#1a73e8] font-medium hover:bg-blue-50/50 rounded-lg cursor-pointer transition-colors">
                                    Use another account
                                </div>
                            </div>

                            <div className="mt-8 text-[11px] text-gray-500 leading-relaxed">
                                To continue, Google will share your name, email address, language preference, and profile picture with Piyush Viral Lab.
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
