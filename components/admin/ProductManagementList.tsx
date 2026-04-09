"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Plus, Edit2, Trash2, Package, Search, LayoutGrid } from "lucide-react"
import Image from "next/image"
import { ProductUploadForm } from "./ProductUploadForm"
import { deleteProduct } from "@/app/actions/product"
import { useToast } from "@/components/ui/use-toast"

export function ProductManagementList({ initialProducts }: { initialProducts: any[] }) {
    const [products, setProducts] = useState(initialProducts)
    const [editingProduct, setEditingProduct] = useState<any | null>(null)
    const [searchTerm, setSearchTerm] = useState("")
    const { toast } = useToast()

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Are you sure you want to remove "${name}" from the collection?`)) return

        const result = await deleteProduct(id)
        if (result.success) {
            setProducts(products.filter(p => p.id !== id))
            toast({
                title: "Removed ✨",
                description: `${name} has been archived.`,
            })
        } else {
            toast({
                title: "Error",
                description: result.error,
                variant: "destructive"
            })
        }
    }

    const filteredProducts = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.sku.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Form Section - Sticky Sidebar */}
            <div className="lg:col-span-4 sticky top-32 space-y-6">
                <div className="bg-white border-2 border-slate-100 rounded-[2.5rem] p-8 shadow-xl shadow-slate-200/20">
                    <ProductUploadForm 
                        key={editingProduct?.id || "new"}
                        product={editingProduct} 
                        onCancel={() => setEditingProduct(null)}
                        onSuccess={() => {
                            setEditingProduct(null)
                            // In Next.js, actions trigger revalidation, but since we have local state, 
                            // we might want to refresh from server or manually update.
                            // For this demo, let's assume the page will revalidate and we can rely on that or window.location.reload() for simplicity.
                            window.location.reload() 
                        }}
                    />
                </div>
                
                {!editingProduct && (
                    <div className="p-8 rounded-[2.5rem] bg-amber-50 border-2 border-amber-100/50 flex flex-col items-center text-center space-y-4">
                        <div className="h-12 w-12 rounded-2xl bg-white flex items-center justify-center text-amber-500 shadow-sm">
                            <Package className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs font-black text-amber-900/40 uppercase tracking-widest leading-none mb-2">Inventory Insight</p>
                            <p className="text-sm font-bold text-amber-900/60 leading-relaxed">
                                Curate your collection with care. High-quality images increase conversion by <span className="text-amber-600 font-black">42%</span>.
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* Table Section */}
            <div className="lg:col-span-8 space-y-8">
                {/* Search & Stats */}
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white border-2 border-slate-100 p-6 rounded-[2rem] shadow-sm">
                    <div className="relative flex-1 w-full max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                            type="text" 
                            placeholder="Filter by name or SKU..."
                            className="w-full h-12 rounded-xl bg-slate-50 border-none pl-12 pr-4 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-amber-400 transition-all outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-4">
                        <div className="px-4 py-2 bg-slate-50 rounded-xl flex items-center gap-2 border border-slate-100">
                           <LayoutGrid className="w-4 h-4 text-slate-400" />
                           <span className="text-xs font-black text-slate-600 uppercase tracking-widest">{filteredProducts.length} Items</span>
                        </div>
                    </div>
                </div>

                <div className="bg-white border-2 border-slate-100 rounded-[3rem] overflow-hidden shadow-sm">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Product Details</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Pricing</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Availability</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredProducts.map((p: any) => (
                                <tr key={p.id} className="hover:bg-amber-50/20 group transition-all">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-6">
                                            <div className="h-16 w-16 rounded-2xl bg-white border-2 border-slate-100 overflow-hidden relative shadow-sm group-hover:scale-105 transition-transform">
                                                {p.imageUrl ? (
                                                    <Image src={p.imageUrl} alt={p.name} fill className="object-cover" />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center text-slate-200">
                                                        <Package className="w-8 h-8" />
                                                    </div>
                                                )}
                                            </div>
                                            <div>
                                                <p className="font-black text-slate-900 text-lg leading-tight mb-1">{p.name}</p>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{p.sku}</span>
                                                    {p.isCustomizable && <Badge className="bg-amber-100 text-amber-600 border-none font-black text-[8px] h-4 px-1">CUSTOM</Badge>}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex flex-col gap-1">
                                            <span className="font-black text-slate-900 text-lg">NT$ {Number(p.memberPrice)}</span>
                                            <span className="text-xs font-bold text-slate-400 line-through">NT$ {Number(p.originalPrice)}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex flex-col gap-2">
                                            <Badge className={
                                                p.currentStock > 10 ? "bg-emerald-50 text-emerald-600 border-none font-black text-[10px] h-6 px-3 rounded-full w-fit" :
                                                p.currentStock > 0 ? "bg-amber-50 text-amber-600 border-none font-black text-[10px] h-6 px-3 rounded-full w-fit" :
                                                "bg-rose-50 text-rose-600 border-none font-black text-[10px] h-6 px-3 rounded-full w-fit"
                                            }>
                                                {p.currentStock} In Stock
                                            </Badge>
                                            {p.currentStock <= 5 && p.currentStock > 0 && (
                                                <p className="text-[10px] font-black text-rose-500 uppercase tracking-tighter">Running Low!</p>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-right">
                                        <div className="flex items-center justify-end gap-3 translate-x-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
                                            <Button 
                                                variant="ghost" 
                                                size="icon" 
                                                onClick={() => {
                                                    setEditingProduct(p)
                                                    window.scrollTo({ top: 0, behavior: 'smooth' })
                                                }}
                                                className="h-10 w-10 rounded-xl bg-slate-100 text-slate-600 hover:bg-amber-400 hover:text-white transition-all shadow-sm"
                                            >
                                                <Edit2 className="w-4 h-4" />
                                            </Button>
                                            <Button 
                                                variant="ghost" 
                                                size="icon" 
                                                onClick={() => handleDelete(p.id, p.name)}
                                                className="h-10 w-10 rounded-xl bg-rose-50 text-rose-400 hover:bg-rose-500 hover:text-white transition-all shadow-sm"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    
                    {filteredProducts.length === 0 && (
                        <div className="py-24 text-center space-y-4">
                            <div className="h-20 w-20 bg-slate-50 rounded-[2rem] flex items-center justify-center text-slate-300 mx-auto">
                                <Search className="w-10 h-10" />
                            </div>
                            <div>
                                <h3 className="text-xl font-black text-slate-900">No Treasures Found</h3>
                                <p className="text-slate-500 font-bold">Try adjusting your search terms or upload a new item.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
