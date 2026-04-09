import { getAdminStats } from "@/app/actions/order"
import { 
  ShoppingBag, 
  AlertTriangle, 
  Package,
  ArrowRight,
  DollarSign,
  Clock,
  CheckCircle2
} from "lucide-react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

export default async function AdminDashboardPage() {
  const stats = await getAdminStats()

  if (!stats) return <div>Failed to load stats</div>

  const cards = [
    {
      title: "Total Revenue",
      value: `NT$ ${stats.revenue.toLocaleString()}`,
      icon: DollarSign,
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    },
    {
      title: "Active Orders",
      value: stats.totalOrders,
      icon: ShoppingBag,
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      title: "Pending Payment",
      value: stats.pendingPayments,
      icon: Clock,
      color: "text-amber-600",
      bg: "bg-amber-50"
    },
    {
      title: "Total Products",
      value: stats.totalProducts,
      icon: Package,
      color: "text-indigo-600",
      bg: "bg-indigo-50"
    }
  ]

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Sunny Dashboard</h1>
          <p className="text-slate-500 font-bold">Your daily ray of sunshine in business metrics.</p>
        </div>
        <div className="flex gap-4">
            <Link href="/admin/products">
                <button className="h-14 px-8 rounded-2xl bg-slate-100 text-slate-900 font-black hover:bg-slate-200 transition-colors flex items-center gap-2">
                    <Package className="w-5 h-5" />
                    Vault
                </button>
            </Link>
            <Link href="/admin/orders">
                <button className="h-14 px-8 rounded-2xl bg-amber-500 text-white font-black hover:bg-amber-600 transition-colors shadow-lg shadow-amber-500/20 flex items-center gap-2">
                    Process Orders
                    <ArrowRight className="w-5 h-5" />
                </button>
            </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-md transition-all group">
            <div className={`h-14 w-14 ${card.bg} ${card.color} rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform`}>
              <card.icon className="w-8 h-8" />
            </div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{card.title}</p>
            <h3 className="text-3xl font-black text-slate-900">{card.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Inventory Alerts */}
        <div className="lg:col-span-12">
            <div className="bg-white rounded-[3rem] border border-slate-200 overflow-hidden shadow-sm">
                <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-500">
                            <AlertTriangle className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-black text-slate-900">Inventory Status</h3>
                    </div>
                    <Badge variant="outline" className="text-rose-600 border-rose-200 font-bold">
                        {stats.outOfStock.length} Items Out of Stock
                    </Badge>
                </div>
                <div className="p-8">
                    {stats.outOfStock.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {stats.outOfStock.map((product: any, i: number) => (
                                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-rose-100/30 border border-rose-100">
                                    <div>
                                        <p className="font-black text-slate-900 leading-none mb-1">{product.name}</p>
                                        <p className="text-[10px] font-black text-rose-400 uppercase tracking-widest">{product.sku}</p>
                                    </div>
                                    <span className="text-[10px] font-black text-white bg-rose-500 px-3 py-1 rounded-full">RESTOCK</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="py-12 text-center space-y-3">
                            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                            <p className="text-slate-500 font-bold text-lg">Inventory levels are healthy! Perfect sunshine.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}
