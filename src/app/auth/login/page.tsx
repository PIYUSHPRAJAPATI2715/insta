"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Zap, ArrowRight, Lock, Mail, Chrome } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { signIn, useSession } from "next-auth/react";

export default function LoginPage() {
    const router = useRouter();
    const { data: session, status } = useSession();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    // Redirect if already logged in
    useEffect(() => {
        if (status === "authenticated") {
            router.push("/dashboard");
        }
    }, [status, router]);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulation: For email login, we still use mock for now
        setTimeout(() => {
            localStorage.setItem("piyushvirallab_user", JSON.stringify({ email }));
            router.push("/dashboard");
        }, 1000);
    };

    const handleGoogleLogin = () => {
        setLoading(true);
        signIn("google");
    };

    if (status === "loading") {
        return (
            <div className="min-h-screen bg-[#09090b] flex items-center justify-center">
                <div className="h-10 w-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#09090b] flex items-center justify-center p-6 relative overflow-hidden">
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
                    <h1 className="text-3xl font-black tracking-tight mb-2">Welcome Back</h1>
                    <p className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">Access your fame dashboard</p>
                </div>

                <div className="space-y-4 mb-8">
                    <button
                        onClick={handleGoogleLogin}
                        disabled={loading}
                        className="w-full bg-white text-black rounded-2xl py-4 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-gray-200 transition-all disabled:opacity-50"
                    >
                        <Chrome className="h-4 w-4" />
                        Sign in with Google
                    </button>
                    <div className="flex items-center gap-4 py-2">
                        <div className="h-px bg-white/5 flex-1" />
                        <span className="text-[10px] font-black text-gray-600 uppercase tracking-widest">OR EMAIL</span>
                        <div className="h-px bg-white/5 flex-1" />
                    </div>
                </div>

                <form onSubmit={handleLogin} className="space-y-6">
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
                        {loading ? "AUTHENTICATING..." : "LOG IN NOW"} <ArrowRight className="h-4 w-4" />
                    </button>
                </form>

                <div className="mt-10 text-center">
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">
                        New to Piyush Viral Lab? <Link href="/auth/signup" className="text-indigo-500 hover:underline">Create Account</Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
}

