import Link from "next/link"
import { LayoutDashboard, ShoppingCart, Package, Settings, LogOut, Sun } from "lucide-react"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen bg-slate-50 font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-200 flex flex-col fixed inset-y-0 h-full">
                <div className="p-8 border-b border-slate-100 flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-amber-400 flex items-center justify-center text-white">
                        <Sun className="w-5 h-5 fill-white" />
                    </div>
                    <span className="text-xl font-black text-slate-900 tracking-tight">Admin.J</span>
                </div>

                <nav className="flex-1 p-4 space-y-1 mt-4">
                    <Link href="/admin" className="flex items-center gap-3 py-3 px-4 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 font-bold transition-all">
                        <LayoutDashboard className="w-5 h-5" />
                        Overview
                    </Link>
                    <Link href="/admin/products" className="flex items-center gap-3 py-3 px-4 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 font-bold transition-all">
                        <Package className="w-5 h-5" />
                        Products
                    </Link>
                    <Link href="/admin/orders" className="flex items-center gap-3 py-3 px-4 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 font-bold transition-all">
                        <ShoppingCart className="w-5 h-5" />
                        Orders
                    </Link>
                    <div className="pt-4 mt-4 border-t border-slate-100">
                        <Link href="/admin/settings" className="flex items-center gap-3 py-3 px-4 rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-900 font-bold transition-all">
                            <Settings className="w-5 h-5" />
                            Settings
                        </Link>
                    </div>
                </nav>

                <div className="p-4 border-t border-slate-100">
                    <Link href="/" className="flex items-center gap-3 py-3 px-4 rounded-xl text-rose-500 hover:bg-rose-50 font-bold transition-all">
                        <LogOut className="w-5 h-5" />
                        Exit Admin
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="ml-64 flex-1 p-10">
                {children}
            </main>
        </div>
    )
}
