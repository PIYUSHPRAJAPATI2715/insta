import { Zap } from "lucide-react";
import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-[#0c0c0e] border-t border-white/5 py-12 md:py-20">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-16 mb-12 md:mb-20">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <div className="bg-indigo-600 p-2 rounded-lg">
                                <Zap className="h-5 w-5 text-white fill-current" />
                            </div>
                            <span className="font-black text-2xl tracking-tighter uppercase">PIYUSH VIRAL LAB</span>
                        </Link>
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-widest leading-loose">
                            India's #1 Instant Fame App. <br />Safe, Anonymous, and Fast.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-8 md:col-span-3 md:grid-cols-3">
                        <div>
                            <h4 className="font-black text-[10px] uppercase tracking-[0.3em] mb-6 md:mb-8 text-indigo-500">Growth</h4>
                            <ul className="space-y-4 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                                <li><Link href="#" className="hover:text-white transition-colors">Genuin Followers</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">Real Likes</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">High-Quality Views</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">Video Reach</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-black text-[10px] uppercase tracking-[0.3em] mb-6 md:mb-8 text-indigo-500">Company</h4>
                            <ul className="space-y-4 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                                <li><Link href="#" className="hover:text-white transition-colors">Status</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">Refund Policy</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">Terms of Use</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">Privacy Cloud</Link></li>
                            </ul>
                        </div>

                        <div className="col-span-2 md:col-span-1">
                            <h4 className="font-black text-[10px] uppercase tracking-[0.3em] mb-6 md:mb-8 text-indigo-500">Contact</h4>
                            <ul className="space-y-4 text-[10px] font-bold uppercase tracking-widest text-gray-500">
                                <li><Link href="#" className="hover:text-white transition-colors">Support Center</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">WhatsApp Help</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors">Celebrity Services</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 md:pt-10 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6 text-center md:text-left">
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-600">
                        &copy; {new Date().getFullYear()} PIYUSH VIRAL LAB. All Fame Guaranteed.
                    </p>
                    <div className="flex gap-8 opacity-30 grayscale pointer-events-none">
                        {/* Payment Icons */}
                    </div>
                </div>
            </div>
        </footer>
    );
}
