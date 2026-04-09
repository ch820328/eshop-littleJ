import { getProducts } from "@/app/actions/product"
import { ProductManagementList } from "@/components/admin/ProductManagementList"
import { Package, Plus } from "lucide-react"

export default async function AdminProductsPage() {
    const products = await getProducts()

    return (
        <div className="space-y-12 pb-24">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-amber-400 flex items-center justify-center text-white shadow-lg shadow-amber-400/20">
                            <Package className="w-6 h-6" />
                        </div>
                        <h1 className="text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-none italic">
                            The Vault
                        </h1>
                    </div>
                    <p className="text-slate-500 font-bold max-w-xl text-lg">
                        Manage your sunny collection. Adjust prices, update inventory, and curate every treasure with artisanal care.
                    </p>
                </div>
            </div>

            <ProductManagementList initialProducts={products} />
        </div>
    )
}
