"use client"

import { useCart } from "@/components/cart/CartContext"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { ArrowLeft, CreditCard } from "lucide-react"
import Link from "next/link"

export default function CheckoutPage() {
    const router = useRouter()
    const { items, total, clearCart } = useCart()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        address: "",
        phone: ""
    })

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        try {
            const finalTotal = total > 2000 ? total : total + 100

            const response = await fetch("/api/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    items,
                    total: finalTotal,
                    shippingAddress: formData
                })
            })

            if (!response.ok) throw new Error("Failed to place order")

            const order = await response.json()
            console.log("Order created:", order.id)

            // Clear cart and redirect to order tracking/payment page
            clearCart()
            router.push(`/orders/${order.id}`)

        } catch (error) {
            console.error(error)
            alert("Something went wrong. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-[hsl(var(--background))] flex items-center justify-center">
                <div className="text-center space-y-4">
                    <p className="text-xl text-[hsl(var(--muted-foreground))]">Your cart is empty.</p>
                    <Link href="/products" className="btn btn-primary">Start Shopping</Link>
                </div>
            </div>
        )
    }

    const finalTotal = total > 2000 ? total : total + 100

    return (
        <div className="min-h-screen bg-[hsl(var(--background))] py-12">
            <div className="container max-w-6xl">
                <Link href="/cart" className="inline-flex items-center gap-2 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] mb-8">
                    <ArrowLeft className="w-4 h-4" /> Back to Cart
                </Link>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Checkout Form */}
                    <div className="space-y-8">
                        <h1 className="text-3xl font-bold text-[hsl(var(--primary-foreground))] font-[family-name:var(--font-outfit)]">
                            Checkout
                        </h1>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold">Shipping Information</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">First Name</label>
                                        <input
                                            name="firstName"
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--input))] bg-white/80"
                                            placeholder="John"
                                            value={formData.firstName}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium">Last Name</label>
                                        <input
                                            name="lastName"
                                            required
                                            className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--input))] bg-white/80"
                                            placeholder="Doe"
                                            value={formData.lastName}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Address</label>
                                    <input
                                        name="address"
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--input))] bg-white/80"
                                        placeholder="123 Baby Lane"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Phone</label>
                                    <input
                                        name="phone"
                                        required
                                        type="tel"
                                        className="w-full px-4 py-3 rounded-xl border border-[hsl(var(--input))] bg-white/80"
                                        placeholder="0912345678"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-xl font-black text-amber-950">Payment Method</h3>
                                <div className="p-8 rounded-[2rem] bg-amber-50 border-2 border-amber-200 shadow-xl shadow-amber-200/20 space-y-6 group">
                                    <div className="flex items-center gap-4">
                                        <div className="h-12 w-12 rounded-2xl bg-amber-400 flex items-center justify-center text-white group-hover:rotate-6 transition-transform">
                                            <CreditCard className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-lg font-black text-amber-950 uppercase tracking-tight">Bank Transfer (ATM/轉帳)</p>
                                            <p className="text-xs font-bold text-amber-500 uppercase tracking-widest leading-none">Default Payment Method</p>
                                        </div>
                                    </div>
                                    
                                    <div className="pt-6 border-t border-amber-200 space-y-4">
                                        <div className="bg-white/50 p-6 rounded-2xl border border-amber-100 space-y-3">
                                            <div className="flex justify-between text-sm font-medium text-amber-900/60 uppercase tracking-widest decoration-dotted underline underline-offset-4">Bank Details</div>
                                            <div className="space-y-1">
                                                <p className="text-lg font-black text-amber-950">Little J Bank (822)</p>
                                                <p className="text-2xl font-black tracking-tighter text-amber-500">123-456-7890-12</p>
                                                <p className="text-sm font-bold text-amber-900/40">Holder: Little.J Studio</p>
                                            </div>
                                        </div>
                                        <p className="text-[10px] font-black text-amber-900/40 uppercase tracking-[0.15em] leading-relaxed">
                                            * Please include your order ID in the transfer note. <br />
                                            * Upload payment proof to your order dashboard after transfer.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full h-16 rounded-full bg-amber-950 text-white font-black text-lg shadow-2xl hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
                            >
                                {loading ? "Processing..." : `Place Order • NT$ ${finalTotal}`}
                            </button>
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div className="glass-panel p-8 h-fit">
                        <h3 className="text-xl font-bold mb-6">Order Summary</h3>
                        <div className="space-y-4 mb-6">
                            {items.map((item) => (
                                <div key={item.id} className="flex justify-between items-start text-sm">
                                    <div>
                                        <p className="font-medium">{item.name} x{item.quantity}</p>
                                        <p className="text-[hsl(var(--muted-foreground))]">
                                            {item.customization?.text ? `"${item.customization.text}"` : "No text"}
                                            {item.customization?.hasImage ? ", Custom Design" : ""}
                                        </p>
                                    </div>
                                    <p className="font-medium">NT$ {item.price * item.quantity}</p>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-[hsl(var(--border))] pt-4 space-y-2">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>NT$ {total}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>{total > 2000 ? "Free" : "NT$ 100"}</span>
                            </div>
                            <div className="flex justify-between font-bold text-lg pt-2">
                                <span>Total</span>
                                <span>NT$ {finalTotal}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
