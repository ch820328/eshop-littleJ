import { notFound } from "next/navigation"
import { db } from "@/lib/db"
import ProductClient from "./product-client"
import { Badge } from "@/components/ui/badge"
import { Heart, Stars, Truck, Sparkles } from "lucide-react"

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params

    const product = await db.product.findUnique({
        where: { id }
    })

    if (!product && id !== "mock-1") {
        notFound()
    }

    const displayProduct = product || {
        id: "mock-1",
        name: "Premium Silver Baby Spoon",
        description: "Hand-crafted sterling silver spoon, perfectly weighted for your little one's first bites. Can be engraved with a date, name, or special message.",
        originalPrice: 150,
        memberPrice: 125,
        imageUrl: "https://images.unsplash.com/photo-1544468266-6a8948003cd7?q=80&w=600&auto=format&fit=crop",
        isCustomizable: true
    }

    return (
        <div className="min-h-screen bg-slate-50/10 pb-32">
            <div className="container mx-auto py-20">
                {/* Product Header & Overview */}
                <div className="space-y-16 mb-24">
                    <div className="text-center max-w-3xl mx-auto space-y-6">
                        <Badge variant="secondary" className="px-6 py-2 text-xs font-black uppercase tracking-[0.3em] rounded-full bg-amber-400/10 text-amber-600 border-amber-200 shadow-sm animate-pulse-slow">
                            Nurturing Moments & Memories
                        </Badge>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-amber-950 tracking-tighter leading-[1.1]">
                            {displayProduct.name}
                        </h1>
                        <p className="text-xl text-amber-900/60 font-medium leading-relaxed max-w-2xl mx-auto">
                            {displayProduct.description}
                        </p>
                    </div>

                    {/* Main Interaction Area */}
                    <ProductClient product={{
                        ...displayProduct,
                        originalPrice: Number(displayProduct.originalPrice),
                        memberPrice: Number(displayProduct.memberPrice)
                    }} />
                </div>

                {/* Sunny Trust Section */}
                <div className="grid md:grid-cols-3 gap-12 pt-20 border-t-4 border-amber-50">
                    <div className="flex flex-col items-center text-center gap-6 group">
                        <div className="w-20 h-20 bg-amber-400 rounded-[2rem] flex items-center justify-center shadow-lg shadow-amber-400/30 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                            <Heart className="w-10 h-10 text-white fill-white" />
                        </div>
                        <div className="space-y-2">
                            <h4 className="text-xl font-black text-amber-950">Safety First</h4>
                            <p className="text-sm font-bold text-amber-900/60 leading-relaxed">Certified non-toxic and hypoallergenic materials safe for your little treasures.</p>
                        </div>
                    </div>

                    <div className="flex flex-col items-center text-center gap-6 group">
                        <div className="w-20 h-20 bg-orange-400 rounded-[2rem] flex items-center justify-center shadow-lg shadow-orange-400/30 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500">
                            <Stars className="w-10 h-10 text-white fill-white" />
                        </div>
                        <div className="space-y-2">
                            <h4 className="text-xl font-black text-amber-950">Hand-Picked Love</h4>
                            <p className="text-sm font-bold text-amber-900/60 leading-relaxed">Every item is chosen with a mother&apos;s care and checked for flawless quality.</p>
                        </div>
                    </div>

                    <div className="flex flex-col items-center text-center gap-6 group">
                        <div className="w-20 h-20 bg-yellow-400 rounded-[2rem] flex items-center justify-center shadow-lg shadow-yellow-400/30 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                            <Truck className="w-10 h-10 text-white fill-white" />
                        </div>
                        <div className="space-y-2">
                            <h4 className="text-xl font-black text-amber-950">Sunny Delivery</h4>
                            <p className="text-sm font-bold text-amber-900/60 leading-relaxed">Fast, insured, and tracked shipping so you know exactly when the joy arrives.</p>
                        </div>
                    </div>
                </div>
                
                {/* Visual Accent */}
                <div className="mt-32 text-center">
                    <div className="inline-flex items-center gap-3 px-8 py-4 bg-amber-50 rounded-full text-amber-900/40 text-sm font-black uppercase tracking-widest border-2 border-amber-100">
                       <Sparkles className="w-4 h-4" /> Handmade with Love in Taiwan <Sparkles className="w-4 h-4" />
                    </div>
                </div>
            </div>
        </div>
    )
}
