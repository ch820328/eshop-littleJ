"use client"

import { useCart } from "@/components/cart/CartContext"
import Link from "next/link"
import Image from "next/image"
import { Trash2, ArrowRight, Gift } from "lucide-react"

export default function CartPage() {
    const { items, removeItem, total, clearCart } = useCart()

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-[hsl(var(--background))] flex flex-col items-center justify-center p-4">
                <h2 className="text-2xl font-bold text-[hsl(var(--primary-foreground))] mb-4">Your cart is empty</h2>
                <p className="text-[hsl(var(--muted-foreground))] mb-8">Looks like you haven&apos;t added any customized gifts yet.</p>
                <Link href="/products" className="btn btn-primary">
                    Start Shopping
                </Link>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[hsl(var(--background))] py-12">
            <div className="container max-w-4xl">
                <h1 className="text-3xl font-bold text-[hsl(var(--primary-foreground))] mb-8 font-[family-name:var(--font-outfit)]">
                    Your Cart
                </h1>

                <div className="grid gap-8 md:grid-cols-3">
                    <div className="md:col-span-2 space-y-4">
                        {items.map((item) => (
                            <div key={item.id} className="glass-panel p-6 flex gap-6 items-center">
                                <div className="relative w-24 h-24 bg-[hsl(var(--muted))] rounded-2xl overflow-hidden flex-shrink-0 border-2 border-white shadow-inner">
                                    {item.image ? (
                                        <Image 
                                            src={item.image} 
                                            alt={item.name} 
                                            fill 
                                            className="object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-amber-200">
                                            <Gift className="w-10 h-10" />
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-semibold text-lg">{item.name}</h3>
                                    <div className="text-sm text-[hsl(var(--muted-foreground))] mt-1 space-y-1">
                                        {item.customization?.text && (
                                            <p>Text: <span className="font-medium text-[hsl(var(--foreground))]">{item.customization.text}</span></p>
                                        )}
                                        {item.customization?.hasImage && (
                                            <p>Custom Design: <span className="font-medium text-[hsl(var(--foreground))]">Yes</span></p>
                                        )}
                                    </div>
                                    <div className="flex justify-between items-center mt-4">
                                        <span className="font-bold text-[hsl(var(--accent))]">NT$ {item.price}</span>
                                        <button
                                            onClick={() => removeItem(item.id)}
                                            className="text-[hsl(var(--muted-foreground))] hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="md:col-span-1">
                        <div className="glass-panel p-6 sticky top-8">
                            <h3 className="font-semibold text-lg mb-4">Order Summary</h3>
                            <div className="space-y-2 mb-4 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-[hsl(var(--muted-foreground))]">Subtotal</span>
                                    <span>NT$ {total}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-[hsl(var(--muted-foreground))]">Shipping</span>
                                    <span>{total > 2000 ? "Free" : "NT$ 100"}</span>
                                </div>
                            </div>
                            <div className="border-t border-[hsl(var(--border))] pt-4 mb-6">
                                <div className="flex justify-between font-bold text-lg">
                                    <span>Total</span>
                                    <span>NT$ {total > 2000 ? total : total + 100}</span>
                                </div>
                            </div>
                            <Link href="/checkout" className="w-full btn btn-primary flex justify-center items-center gap-2">
                                Checkout <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
