"use client";

import Link from "next/link";
import { Instagram, Zap, User, LogOut } from "lucide-react";
import { useSession, signOut } from "next-auth/react";

export function Navbar() {
    const { data: session } = useSession();

    return (
        <nav className="fixed w-full z-50 glass top-0">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between h-18 py-4">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="bg-indigo-600 p-2 rounded-lg">
                            <Zap className="h-5 w-5 text-white fill-current" />
                        </div>
                        <span className="font-black text-xl md:text-2xl tracking-tighter">PIYUSH VIRAL LAB</span>
                    </Link>

                    <div className="flex items-center gap-4">
                        {session ? (
                            <div className="flex items-center gap-4">
                                <Link href="/dashboard" className="text-xs font-black hover:text-indigo-400 transition-colors uppercase tracking-widest flex items-center gap-2">
                                    <User className="h-4 w-4" />
                                    {session.user?.name?.split(' ')[0]}
                                </Link>
                                <button
                                    onClick={() => signOut()}
                                    className="bg-white/5 hover:bg-white/10 text-white p-2 rounded-lg transition-all"
                                    title="Sign Out"
                                >
                                    <LogOut className="h-4 w-4" />
                                </button>
                            </div>
                        ) : (
                            <>
                                <Link href="/auth/login" className="text-xs font-black hover:text-indigo-400 transition-colors hidden sm:block uppercase tracking-widest">
                                    Log In
                                </Link>
                                <Link href="/auth/signup" className="bg-indigo-600 text-white px-6 py-2.5 rounded-full text-xs font-black hover:bg-indigo-700 transition-all uppercase tracking-widest shadow-lg shadow-indigo-600/20">
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
