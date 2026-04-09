import { getProducts } from "@/app/actions/product"
import ProductCard from "@/components/product/ProductCard"
import { Sparkles } from "lucide-react"

export default async function ProductsPage() {
    const products = await getProducts()

    return (
        <div className="min-h-screen bg-amber-50/20 py-24 pb-48 selection:bg-amber-100">
            <div className="container mx-auto px-6 lg:px-8">
                {/* Header */}
                <div className="max-w-3xl mb-24 space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 mx-auto">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-xs font-black uppercase tracking-widest">
                        <Sparkles className="w-4 h-4" />
                        Our Collection
                    </div>
                    <h1 className="text-5xl font-black text-amber-950 tracking-tight">
                        Sunny Gifts for <br />
                        <span className="text-amber-500">Little Wonders</span>
                    </h1>
                    <p className="text-lg text-amber-900/60 font-medium">
                        Explore our hand-crafted, baby-safe essentials. Each piece is ready to be personalized with your unique touch.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {products.map((product: any) => (
                        <ProductCard 
                            key={product.id} 
                            product={{
                                id: product.id,
                                name: product.name,
                                price: Number(product.memberPrice) > 0 ? Number(product.memberPrice) : Number(product.originalPrice),
                                imageUrl: product.imageUrl,
                                isCustomizable: product.isCustomizable,
                                category: "Little.J Original"
                            }} 
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}
