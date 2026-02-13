"use client";

import { ArrowRight, Shield, Star, Users } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="relative pt-24 md:pt-32 pb-12 md:pb-20 overflow-hidden bg-[#09090b]">
            {/* Dynamic Background Elements */}
            <div className="absolute top-[-10%] right-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-indigo-600/20 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-10%] left-[-10%] w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-blue-600/10 rounded-full blur-[60px] md:blur-[100px] pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 px-3 py-1 md:px-4 md:py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] md:text-xs font-black uppercase tracking-widest mb-6 md:mb-10"
                >
                    <Star className="h-3 w-3 fill-current" /> #1 Fame App of India
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-8xl font-black tracking-tightest mb-4 md:mb-8 leading-[0.9]"
                >
                    INSTANT FAME<br /><span className="text-gradient">IN YOUR POCKET</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-sm md:text-lg text-gray-400 mb-8 md:mb-12 max-w-xl mx-auto font-medium px-2"
                >
                    Join thousands of celebrities and influencers using Piyush Viral Lab for genuine, high-speed growth. No password, 100% safe.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="max-w-2xl mx-auto p-1 rounded-[1.5rem] md:rounded-[2rem] bg-gradient-to-r from-indigo-500 to-blue-600 shadow-2xl shadow-indigo-500/20"
                >
                    <div className="bg-[#121217] rounded-[1.4rem] md:rounded-[1.9rem] p-2 flex flex-col md:flex-row items-center gap-2">
                        <input
                            type="text"
                            placeholder="Paste Instagram Profile Link..."
                            className="w-full bg-transparent border-none outline-none px-4 md:px-6 py-3 md:py-4 text-white placeholder:text-gray-600 font-bold text-sm md:text-base text-center md:text-left"
                        />
                        <button
                            onClick={() => window.location.href = '/dashboard'}
                            className="w-full md:w-auto bg-white text-black px-8 md:px-10 py-3 md:py-4 rounded-[1rem] md:rounded-[1.5rem] font-black hover:bg-indigo-50 transition-all flex items-center justify-center gap-2 group whitespace-nowrap text-xs md:text-sm uppercase tracking-wide"
                        >
                            BOOST NOW <ArrowRight className="h-4 w-4 md:h-5 md:w-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                    className="mt-16 flex flex-wrap justify-center gap-10 opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
                >
                    <div className="flex items-center gap-2 font-black text-xs uppercase tracking-widest">
                        <Shield className="h-4 w-4" /> 100% Anonymous
                    </div>
                    <div className="flex items-center gap-2 font-black text-xs uppercase tracking-widest">
                        <Users className="h-4 w-4" /> Real Engagement
                    </div>
                    <div className="flex items-center gap-2 font-black text-xs uppercase tracking-widest">
                        Celebrity Trusted
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
