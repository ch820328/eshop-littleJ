import { getOrders, updateOrderStatus } from "@/app/actions/order"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ShoppingCart, Eye, CheckCircle2, Truck, Box, FileSearch, Heart, User, Calendar, CreditCard, Clock, AlertCircle } from "lucide-react"
import Image from "next/image"

export default async function AdminOrdersPage() {
    const orders = await getOrders()

    return (
        <div className="space-y-12">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="space-y-1">
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">Orders Audit</h1>
                    <p className="text-slate-500 font-bold">Review and process every precious order from our sunny family.</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-2xl border border-slate-200 text-xs font-black text-slate-500 uppercase tracking-widest">
                   <Calendar className="w-4 h-4" />
                   April 2026
                </div>
            </div>

            {/* Orders Feed */}
            <div className="space-y-6">
                {orders.map((order: any) => (
                    <div key={order.id} className="bg-white border border-slate-200 rounded-[2.5rem] p-8 shadow-sm hover:shadow-md transition-all group">
                        <div className="grid lg:grid-cols-12 gap-8 items-start">
                            {/* Summary Column */}
                            <div className="lg:col-span-3 space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500">
                                        <ShoppingCart className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">ORDER ID</p>
                                        <p className="font-black text-slate-900 line-clamp-1">{order.id}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 pt-2">
                                    <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                                        <User className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-black text-slate-400 uppercase tracking-widest">CUSTOMER</p>
                                        <p className="font-black text-slate-900">{order.user?.name || (order.shippingAddress as any)?.firstName || "Guest"}</p>
                                    </div>
                                </div>
                                <div className="pt-4 flex flex-col gap-2">
                                    <Badge className={
                                        order.status === 'PAID' || order.status === 'SHIPPED' ? "bg-emerald-50 text-emerald-600 border-none font-black px-4 py-1.5 rounded-full w-fit" :
                                        order.status === 'PAYMENT_SUBMITTED' ? "bg-blue-50 text-blue-600 border-none font-black px-4 py-1.5 rounded-full w-fit" :
                                        order.status === 'PENDING_PAYMENT' ? "bg-amber-50 text-amber-600 border-none font-black px-4 py-1.5 rounded-full w-fit" :
                                        "bg-slate-100 text-slate-600 border-none font-black px-4 py-1.5 rounded-full w-fit"
                                    }>
                                        {order.status.replace('_', ' ')}
                                    </Badge>
                                </div>
                            </div>

                            {/* Details Column */}
                            <div className="lg:col-span-6 space-y-4 border-l border-slate-100 pl-8">
                                <div className="space-y-4">
                                    <p className="text-xs font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 pb-2">Purchase Details</p>
                                    {order.orderItems.map((item: any) => (
                                        <div key={item.id} className="flex gap-4 p-4 rounded-2xl bg-slate-50/50 hover:bg-slate-50 transition-colors">
                                            <div className="h-16 w-16 bg-white rounded-xl shadow-sm overflow-hidden relative border border-slate-100">
                                                {item.product.imageUrl && <Image src={item.product.imageUrl} alt={item.product.name} fill className="object-cover" />}
                                            </div>
                                            <div className="flex-1 space-y-1">
                                                <div className="flex justify-between items-start">
                                                    <h5 className="font-black text-slate-900 text-sm">{item.product.name}</h5>
                                                    <span className="text-xs font-black text-amber-600">x{item.quantity}</span>
                                                </div>
                                                {item.engravingData?.text && (
                                                  <div className="p-2 bg-white rounded-xl border border-slate-100 mt-2">
                                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
                                                      <FileSearch className="w-3 h-3" /> Customization
                                                    </p>
                                                    <p className="text-[11px] font-bold text-slate-600">"{item.engravingData.text}"</p>
                                                  </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Payment Proof Section */}
                                {order.paymentDetails && (
                                    <div className="p-6 rounded-[2rem] bg-indigo-50 border-2 border-indigo-100 space-y-4">
                                        <div className="flex items-center justify-between">
                                            <p className="text-xs font-black text-indigo-400 uppercase tracking-widest flex items-center gap-2">
                                                <CreditCard className="w-4 h-4" /> Payment Submission
                                            </p>
                                            <Badge className="bg-indigo-600 text-white border-none font-black px-3 py-1 rounded-full text-[10px]">VERIFY NEEDED</Badge>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="bg-white p-3 rounded-xl border border-indigo-50">
                                                <p className="text-[10px] font-black text-indigo-300 uppercase tracking-widest">Account Last 5</p>
                                                <p className="font-black text-indigo-900">{(order.paymentDetails as any).accountLast5}</p>
                                            </div>
                                            <div className="bg-white p-3 rounded-xl border border-indigo-50">
                                                <p className="text-[10px] font-black text-indigo-300 uppercase tracking-widest">Transfer Date</p>
                                                <p className="font-black text-indigo-900">{(order.paymentDetails as any).date}</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Actions Column */}
                            <div className="lg:col-span-3 space-y-3 pt-6 lg:pt-0 border-l border-slate-100 pl-8">
                                <p className="text-xs font-black text-slate-400 uppercase tracking-widest text-center border-b border-slate-50 pb-2">Operations</p>
                                <div className="grid grid-cols-1 gap-2">
                                  <form action={async (formData) => {
                                      "use server"
                                      await updateOrderStatus(order.id, "PAID")
                                  }}>
                                      <Button variant="outline" className="w-full justify-start gap-3 rounded-2xl border-slate-200 text-slate-600 hover:text-emerald-600 hover:border-emerald-200 hover:bg-emerald-50 h-12">
                                          <CheckCircle2 className="w-4 h-4" />
                                          Confirm Payment
                                      </Button>
                                  </form>
                                  <form action={async (formData) => {
                                      "use server"
                                      await updateOrderStatus(order.id, "SHIPPED")
                                  }}>
                                      <Button variant="outline" className="w-full justify-start gap-3 rounded-2xl border-slate-200 text-slate-600 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 h-12">
                                          <Truck className="w-4 h-4" />
                                          Mark Shipped
                                      </Button>
                                  </form>
                                  <form action={async (formData) => {
                                      "use server"
                                      await updateOrderStatus(order.id, "CANCELLED")
                                  }}>
                                      <Button variant="outline" className="w-full justify-start gap-3 rounded-2xl border-slate-200 text-slate-600 hover:text-rose-600 hover:border-rose-200 hover:bg-rose-50 h-12">
                                          <AlertCircle className="w-4 h-4" />
                                          Cancel Order
                                      </Button>
                                  </form>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {orders.length === 0 && (
                    <div className="h-64 flex flex-col items-center justify-center bg-white border-2 border-dashed border-slate-200 rounded-[3rem] text-slate-400 space-y-4">
                        <Box className="w-12 h-12" />
                        <p className="font-bold">No orders found. Ready for the next sunshine!</p>
                    </div>
                )}
            </div>
        </div>
    )
}

