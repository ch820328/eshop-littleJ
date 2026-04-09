"use client"

import { useState } from "react"
import { useCart } from "@/components/cart/CartContext"
import CustomizationEditor from "@/components/product/CustomizationEditor"
import { ShoppingBag, CheckCircle2, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ProductClient({ product }: { product: any }) {
    const { addItem } = useCart()
    const [savedCustomization, setSavedCustomization] = useState<any>(null)
    const [isAdded, setIsAdded] = useState(false)

    const handleSaveCustomization = (customization: any) => {
        setSavedCustomization(customization)
    }

    const handleAddToCart = () => {
        addItem({
            id: product.id,
            name: product.name,
            price: Number(product.memberPrice) + (savedCustomization ? 50 : 0),
            image: product.imageUrl,
            quantity: 1,
            customization: savedCustomization || {}
        })
        
        setIsAdded(true)
        setTimeout(() => setIsAdded(false), 2000)
    }

    return (
        <div className="space-y-16">
            {/* Customization Editor Section */}
            <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-tr from-amber-400/20 to-orange-400/20 rounded-[4rem] blur-3xl opacity-50 group-hover:opacity-75 transition-opacity" />
                <div className="relative bg-white/40 backdrop-blur-2xl rounded-[3rem] p-10 border border-white/60 shadow-[0_32px_128px_-32px_rgba(38,92,50,0.15)]">
                    <CustomizationEditor 
                        productImageUrl={product.imageUrl || "https://placehold.co/600x600/png?text=Jewelry"} 
                        onSave={handleSaveCustomization}
                    />
                </div>
            </div>

            {/* Final Action Bar */}
            <div className="sticky bottom-8 z-50 max-w-4xl mx-auto flex items-center justify-between p-8 bg-white/80 backdrop-blur-2xl border-4 border-amber-100 rounded-[3rem] shadow-2xl shadow-amber-950/10 transition-all hover:scale-[1.02]">
                <div className="space-y-1">
                    <p className="text-xs font-black text-amber-900/40 uppercase tracking-[0.2em] flex items-center gap-2">
                        <Heart className="w-3 h-3 fill-amber-400 text-amber-400" />
                        One of a kind
                    </p>
                    <p className="text-5xl font-black text-amber-950">
                        ${Number(product.memberPrice) + (savedCustomization ? 50 : 0)}
                    </p>
                </div>

                <Button
                    size="lg"
                    onClick={handleAddToCart}
                    disabled={isAdded}
                    className="sunny-button h-20 px-16 text-2xl font-black"
                >
                    {isAdded ? (
                        <>
                            <CheckCircle2 className="w-8 h-8 mr-3" />
                            Added!
                        </>
                    ) : (
                        <>
                            <ShoppingBag className="w-8 h-8 mr-3" />
                            Bag it up
                        </>
                    )}
                </Button>
            </div>
        </div>
    )
}
