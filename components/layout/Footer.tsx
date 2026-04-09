import { Sun, Heart, Instagram, Facebook, Send } from "lucide-react"
import Link from "next/link"

export default function Footer() {
    return (
        <footer className="mt-auto relative bg-amber-50/50 pt-24 pb-12 overflow-hidden">
            {/* Wave Divider */}
            <div className="absolute top-0 left-0 w-full overflow-hidden -translate-y-[99%] leading-[0]">
                <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[80px] fill-amber-50/50">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
                </svg>
            </div>

            <div className="container mx-auto">
                <div className="grid md:grid-cols-12 gap-16 mb-20">
                    {/* Brand Section */}
                    <div className="md:col-span-4 space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-2xl bg-amber-400 flex items-center justify-center text-white shadow-lg">
                                <Sun className="w-6 h-6 fill-white" />
                            </div>
                            <span className="text-2xl font-black text-amber-950 tracking-tighter">Little.J</span>
                        </div>
                        <p className="text-amber-900/60 font-medium leading-relaxed">
                            Nurturing customized gifts crafted with a mother&apos;s love and a child&apos;s wonder. Making every first moment a lifetime memory.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-3 bg-white rounded-full text-amber-400 shadow-sm hover:scale-110 transition-transform">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-3 bg-white rounded-full text-amber-400 shadow-sm hover:scale-110 transition-transform">
                                <Facebook className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Access */}
                    <div className="md:col-span-2">
                        <h4 className="font-black text-amber-950 uppercase tracking-widest text-xs mb-8">Shop</h4>
                        <ul className="space-y-4 text-sm font-bold text-amber-900/40">
                            <li><Link href="/products" className="hover:text-amber-500 transition-colors">New Arrivals</Link></li>
                            <li><Link href="/products" className="hover:text-amber-500 transition-colors">Best Sellers</Link></li>
                            <li><Link href="/products" className="hover:text-amber-500 transition-colors">Memory Boxes</Link></li>
                        </ul>
                    </div>

                    <div className="md:col-span-2">
                        <h4 className="font-black text-amber-950 uppercase tracking-widest text-xs mb-8">Nurture</h4>
                        <ul className="space-y-4 text-sm font-bold text-amber-900/40">
                            <li><Link href="/about" className="hover:text-amber-500 transition-colors">Safety Standard</Link></li>
                            <li><Link href="/about" className="hover:text-amber-500 transition-colors">Care Guide</Link></li>
                            <li><Link href="/about" className="hover:text-amber-500 transition-colors">Return Love</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter Section */}
                    <div className="md:col-span-4 space-y-6">
                        <h4 className="font-black text-amber-950 uppercase tracking-widest text-xs">Join our Family</h4>
                        <p className="text-sm font-bold text-amber-900/40">
                            Subscribe for gentle parenting tips and exclusive sunny offers.
                        </p>
                        <div className="relative group">
                            <input
                                type="email"
                                placeholder="mom@example.com"
                                className="w-full h-14 pl-6 pr-16 rounded-full border-2 border-amber-100 bg-white/50 focus:border-amber-400 focus:ring-4 focus:ring-amber-400/10 outline-none transition-all font-bold"
                            />
                            <button className="absolute right-2 top-2 h-10 w-10 rounded-full bg-amber-400 text-white flex items-center justify-center shadow-lg shadow-amber-400/30 hover:scale-105 active:scale-95 transition-all">
                                <Send className="w-5 h-5 fill-white" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-10 border-t border-amber-100 flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-black uppercase tracking-[0.2em] text-amber-900/30">
                    <p className="flex items-center gap-2">
                        © 2026 Little.J — With <Heart className="w-3 h-3 fill-amber-300 text-amber-300" /> from Taiwan
                    </p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-amber-500 transition-colors">Privacy</a>
                        <a href="#" className="hover:text-amber-500 transition-colors">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
