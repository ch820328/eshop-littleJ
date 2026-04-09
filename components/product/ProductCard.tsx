"use client"

import Link from "next/link"
import Image from "next/image"
import { useCart } from "@/components/cart/CartContext"
import { useToast } from "@/components/ui/use-toast"
import { ShoppingBag, Sun } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface ProductCardProps {
    product: {
        id: string
        name: string
        price: number | string
        category?: string
        tag?: string
        imageUrl?: string
        isCustomizable?: boolean
    }
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addItem } = useCart()
    const { toast } = useToast()

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        
        addItem({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            image: product.imageUrl,
            quantity: 1,
            customization: {}
        })

        toast({
            title: "Added to Bag! 🎁",
            description: `${product.name} is now in your cart.`,
        })

        // Visual feedback on the button
        const btn = e.currentTarget as HTMLButtonElement;
        const originalText = btn.innerHTML;
        btn.innerHTML = "Added!";
        btn.classList.add("bg-amber-600", "text-white");
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.classList.remove("bg-amber-600", "text-white");
        }, 2000);
    }

    return (
        <div className="group relative">
            <Link href={`/product/${product.id}`} className="block">
                <div className="relative aspect-[4/5] rounded-[2.5rem] bg-amber-50/50 overflow-hidden mb-8 shadow-sm group-hover:shadow-2xl group-hover:shadow-amber-900/10 transition-all duration-500 hover:-translate-y-2 border border-white">
                    {product.imageUrl ? (
                        <Image 
                            src={product.imageUrl} 
                            alt={product.name} 
                            fill 
                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-amber-200">
                            <Sun className="w-20 h-20" />
                        </div>
                    )}
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 to-transparent opacity-group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Tags & Badges */}
                    <div className="absolute top-6 left-6 flex flex-col gap-2">
                        {product.tag && (
                            <div className="px-4 py-1 rounded-full bg-white text-[10px] font-black uppercase tracking-widest text-amber-600 shadow-sm">
                                {product.tag}
                            </div>
                        )}
                        {product.isCustomizable && (
                            <Badge className="bg-amber-400/90 backdrop-blur-md text-white border-none px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-sm w-fit">
                                Customize ✨
                            </Badge>
                        )}
                    </div>
                </div>
            </Link>

            {/* Quick Add Button - Moved outside Link wrapper to prevent re-direction */}
            <div className="absolute bottom-28 left-6 right-6 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 z-20">
                <button 
                    onClick={handleAddToCart}
                    className="w-full h-14 rounded-2xl bg-white/95 backdrop-blur-md text-amber-950 font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl hover:bg-amber-400 hover:text-white transition-all active:scale-95 pointer-events-auto"
                >
                    <ShoppingBag className="w-5 h-5" />
                    Bag it up
                </button>
            </div>

            <div className="px-4 space-y-1">
                <div className="flex items-center justify-between">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-400">
                        {product.category || "Little.J Original"}
                    </span>
                    <span className="text-lg font-black text-amber-950">NT$ {product.price}</span>
                </div>
                <h3 className="text-xl font-black text-amber-950 group-hover:text-amber-500 transition-colors line-clamp-1">
                    {product.name}
                </h3>
            </div>
        </div>
    )
}
