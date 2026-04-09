"use client"

import Link from "next/link"
import { ShoppingBag, Menu, User, Sun, LogOut, ShieldCheck } from "lucide-react"
import { useCart } from "@/components/cart/CartContext"
import ThemeSwitcher from "./ThemeSwitcher"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { useSession, signOut } from "next-auth/react"

export default function Navbar() {
    const { items } = useCart()
    const { data: session, status } = useSession()
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

    return (
        <nav className="sticky top-0 z-[100] w-full border-b border-amber-100 bg-white/70 backdrop-blur-2xl">
            <div className="container flex h-24 items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-4 group">
                    <div className="h-14 w-14 rounded-[1.5rem] bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center text-white shadow-xl shadow-amber-400/20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                        <Sun className="w-9 h-9 fill-white" />
                    </div>
                    <div className="flex flex-col -space-y-1">
                      <span className="text-3xl font-black text-amber-950 tracking-tighter">
                          Little.J
                      </span>
                      <span className="text-[10px] font-black uppercase tracking-[0.3em] text-amber-500">
                          Sunny & Sweet
                      </span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-10 text-sm font-black uppercase tracking-[0.15em] text-amber-900/40">
                    <Link href="/products" className="hover:text-amber-500 transition-colors">
                        Shop
                    </Link>
                    <Link href="/about" className="hover:text-amber-500 transition-colors">
                        Our Story
                    </Link>
                    <Link href="/blog" className="hover:text-amber-500 transition-colors">
                        Mom Life
                    </Link>
                    {session?.user?.role === "ADMIN" && (
                        <Link href="/admin" className="text-amber-600 hover:text-amber-700 transition-colors flex items-center gap-1 bg-amber-50 px-4 py-2 rounded-full border border-amber-100">
                           <ShieldCheck className="w-4 h-4" />
                           Admin
                        </Link>
                    )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <ThemeSwitcher />

                    {session ? (
                        <div className="flex items-center gap-2">
                            <div className="hidden lg:flex flex-col items-end -space-y-1 mr-2 text-right">
                                <span className="text-sm font-black text-amber-950">{session.user?.name || "Member"}</span>
                                <span className="text-[10px] font-black uppercase text-amber-500 flex items-center gap-1">
                                    {session.user?.role === "ADMIN" && <ShieldCheck className="w-3 h-3" />}
                                    {session.user?.role}
                                </span>
                            </div>
                            <button
                                onClick={() => signOut()}
                                className="p-3 bg-red-400/10 hover:bg-red-400/20 text-red-500 rounded-full transition-all group"
                                title="Sign Out"
                            >
                                <LogOut className="w-6 h-6 group-hover:scale-110 transition-transform" />
                            </button>
                        </div>
                    ) : (
                        <Link href="/login" className="p-3 hover:bg-amber-50 rounded-full transition-all text-amber-900/60 hover:text-amber-500">
                            <User className="w-7 h-7" />
                        </Link>
                    )}

                    <Link href="/cart" className="relative p-3 bg-amber-400/10 hover:bg-amber-400/20 rounded-full transition-all text-amber-600 group">
                        <ShoppingBag className="w-7 h-7 group-hover:scale-110 transition-transform" />
                        {itemCount > 0 && (
                            <span className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-amber-500 text-white text-xs font-black flex items-center justify-center shadow-lg shadow-amber-500/30 animate-in zoom-in border-2 border-white">
                                {itemCount}
                            </span>
                        )}
                    </Link>

                    <button
                        className="md:hidden p-3 hover:bg-amber-50 rounded-full transition-all"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <Menu className="w-7 h-7 text-amber-900/60" />
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden absolute top-24 left-0 w-full bg-white/95 backdrop-blur-2xl border-b border-amber-100 p-8 space-y-6 animate-in slide-in-from-top-8 shadow-2xl rounded-b-[3rem]">
                    <Link href="/products" className="block py-4 px-6 rounded-[1.5rem] bg-amber-50 hover:bg-amber-100 text-xl font-black text-amber-950 transition-colors">
                        Shop
                    </Link>
                    <Link href="/about" className="block py-4 px-6 rounded-[1.5rem] hover:bg-amber-50 text-xl font-black text-amber-950 transition-colors">
                        Our Story
                    </Link>
                    <Link href="/blog" className="block py-4 px-6 rounded-[1.5rem] hover:bg-amber-50 text-xl font-black text-amber-950 transition-colors">
                        Mom Life
                    </Link>
                </div>
            )}
        </nav>
    )
}
