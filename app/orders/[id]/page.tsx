import { getOrder } from "@/app/actions/order"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Package, Truck, CreditCard, CheckCircle2, LayoutGrid, Sun } from "lucide-react"
import PaymentUploadForm from "@/components/order/PaymentUploadForm"
import { Badge } from "@/components/ui/badge"

export default async function OrderPage({ params }: { params: { id: string } }) {
  const order = await getOrder(params.id)

  if (!order) {
    notFound()
  }

  const isPending = order.status === "PENDING_PAYMENT"

  return (
    <div className="min-h-screen bg-[hsl(var(--background))] py-12 lg:py-24">
      <div className="container max-w-5xl space-y-12">
        {/* Breadcrumbs */}
        <div className="flex items-center justify-between">
          <Link href="/products" className="inline-flex items-center gap-2 text-sm font-black text-amber-900/40 hover:text-amber-600 transition-colors uppercase tracking-[0.15em]">
            <ArrowLeft className="w-4 h-4" /> Back to Store
          </Link>
          <div className="px-6 py-2 rounded-full bg-white border border-amber-100 shadow-sm text-xs font-black text-amber-500 uppercase tracking-widest flex items-center gap-2">
            <LayoutGrid className="w-4 h-4" /> Order #{order.id.slice(-8).toUpperCase()}
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Main Content */}
          <div className="lg:col-span-12 space-y-12">
            
            {/* Order Status Hero */}
            <div className="glass-panel p-12 text-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform duration-1000" />
              <div className="relative z-10 space-y-6">
                <div className="w-20 h-20 bg-amber-400 rounded-[2rem] flex items-center justify-center text-white mx-auto shadow-2xl shadow-amber-400/40 transform -rotate-3 group-hover:rotate-6 transition-transform duration-500">
                  {order.status === "SHIPPED" ? <Truck className="w-10 h-10" /> : <Package className="w-10 h-10" />}
                </div>
                <div>
                  <h1 className="text-4xl lg:text-5xl font-black text-amber-950 tracking-tighter leading-none mb-4">
                    {order.status === "PENDING_PAYMENT" ? "Awaiting Payment ⏳" : "Order in Progress ✨"}
                  </h1>
                  <p className="text-amber-900/60 font-bold uppercase tracking-widest text-sm">
                    {order.status === "PENDING_PAYMENT" ? "Your order is reserved. Please complete the transfer." : "Our artisans are crafting your precious package."}
                  </p>
                </div>
                <div className="flex justify-center gap-4">
                  <Badge className="bg-amber-100/50 text-amber-700 border-none font-black px-6 py-2 rounded-full text-xs uppercase tracking-widest">
                    Status: {order.status}
                  </Badge>
                  <Badge className="bg-amber-950 text-white border-none font-black px-6 py-2 rounded-full text-xs uppercase tracking-widest">
                    Total: NT$ {Number(order.finalAmount)}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Payment Section */}
              <div className="space-y-8">
                {isPending ? (
                  <PaymentUploadForm orderId={order.id} />
                ) : (
                  <div className="p-10 rounded-[3rem] bg-white border border-amber-100 space-y-6 shadow-xl shadow-amber-950/5">
                    <div className="flex items-center gap-4 border-b border-amber-50 pb-6">
                        <div className="h-14 w-14 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center">
                            <CheckCircle2 className="w-8 h-8" />
                        </div>
                        <div>
                            <p className="text-lg font-black text-amber-950 uppercase tracking-tight">Payment Received</p>
                            <p className="text-xs font-bold text-emerald-500 uppercase tracking-widest">Success</p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-6 rounded-[2rem] bg-slate-50 border border-slate-100">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Receipt Ref</p>
                                <p className="font-black text-slate-900">Verified</p>
                            </div>
                            <div className="p-6 rounded-[2rem] bg-slate-50 border border-slate-100">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Confirmed At</p>
                                <p className="font-black text-slate-900">{new Date(order.updatedAt).toLocaleDateString()}</p>
                            </div>
                        </div>
                    </div>
                  </div>
                )}

                {/* Shipping info */}
                <div className="p-10 rounded-[3rem] bg-white border border-amber-100 space-y-6 shadow-xl shadow-amber-950/5">
                    <h4 className="text-xl font-black text-amber-950 uppercase tracking-tight">Delivery Details</h4>
                    <div className="space-y-4 pt-4">
                        <div className="flex gap-4">
                            <div className="h-10 w-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500 flex-shrink-0">
                                <Truck className="w-5 h-5" />
                            </div>
                            <div className="space-y-1">
                                <p className="text-xs font-black text-amber-900/40 uppercase tracking-widest leading-none">Shipping To</p>
                                <p className="font-black text-amber-950 text-lg">{(order.shippingAddress as any).firstName} {(order.shippingAddress as any).lastName}</p>
                                <p className="text-amber-900/60 font-medium tracking-tight">{(order.shippingAddress as any).address}</p>
                                <p className="text-amber-900/60 font-medium tracking-tight">{(order.shippingAddress as any).phone}</p>
                            </div>
                        </div>
                    </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-10 rounded-[3rem] bg-white border border-amber-100 space-y-8 shadow-xl shadow-amber-950/5">
                <h4 className="text-xl font-black text-amber-950 uppercase tracking-tight">Order Contents</h4>
                <div className="space-y-6">
                  {order.orderItems.map((item: any) => (
                    <div key={item.id} className="flex gap-6 items-center p-4 rounded-[2.5rem] bg-amber-50/50 hover:bg-amber-50 transition-colors group">
                      <div className="relative h-20 w-20 bg-white rounded-2xl overflow-hidden border-2 border-white shadow-sm flex-shrink-0">
                        {item.product.imageUrl ? (
                            <Image src={item.product.imageUrl} alt={item.product.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center text-amber-200">
                                <Sun className="w-8 h-8" />
                            </div>
                        )}
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex justify-between items-start">
                          <h5 className="font-black text-amber-950">{item.product.name}</h5>
                          <span className="text-xs font-black text-amber-600 px-3 py-1 bg-white rounded-full shadow-sm">x{item.quantity}</span>
                        </div>
                        <p className="text-xs font-bold text-amber-900/40 uppercase tracking-widest">{item.product.sku}</p>
                        {item.engravingData?.text && (
                          <p className="text-[10px] font-black text-amber-500 bg-amber-100/50 px-2 py-1 rounded w-fit uppercase tracking-tighter mt-2">
                             Custom: "{item.engravingData.text}"
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-8 border-t border-amber-50 space-y-2">
                   <div className="flex justify-between text-sm font-bold text-amber-900/60 uppercase tracking-widest">
                       <span>Bag Total</span>
                       <span>NT$ {Number(order.finalAmount)}</span>
                   </div>
                   <div className="flex justify-between text-lg font-black text-amber-950 pt-2 border-t border-amber-100">
                       <span>Total Amount</span>
                       <span className="text-2xl tracking-tighter">NT$ {Number(order.finalAmount)}</span>
                   </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
