import { Settings, Shield, Bell, Zap, Save } from "lucide-react"

export default function SettingsPage() {
    return (
        <div className="max-w-4xl space-y-12 pb-20">
            <div className="space-y-2">
                <h1 className="text-4xl font-black text-slate-900 tracking-tight">Settings</h1>
                <p className="text-slate-500 font-medium">Configure your Admin.J dashboard and store preferences.</p>
            </div>

            <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
                {/* Store Profile */}
                <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8 group">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-amber-100 flex items-center justify-center text-amber-500 group-hover:rotate-12 transition-transform">
                            <Settings className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-black text-slate-900">Store Profile</h3>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 tracking-widest uppercase">Store Name</label>
                            <input type="text" defaultValue="Little.J" className="w-full h-14 px-6 rounded-2xl bg-slate-50 border-2 border-slate-100 focus:border-amber-400 outline-none transition-all font-bold" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 tracking-widest uppercase">Support Email</label>
                            <input type="email" defaultValue="hello@littlej.com" className="w-full h-14 px-6 rounded-2xl bg-slate-50 border-2 border-slate-100 focus:border-amber-400 outline-none transition-all font-bold" />
                        </div>
                    </div>
                </div>

                {/* Notifications */}
                <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8 group">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-500 group-hover:rotate-12 transition-transform">
                            <Bell className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-black text-slate-900">Notifications</h3>
                    </div>
                    <div className="space-y-4">
                        {[
                            { label: "New Order Alerts", desc: "Get notified when a customer places an order." },
                            { label: "Inventory Notifications", desc: "Receive alerts when products are low on stock." },
                            { label: "Weekly Store Report", desc: "Summary of your revenue and site traffic." }
                        ].map((n, i) => (
                            <div key={i} className="flex items-center justify-between p-6 rounded-2xl bg-slate-50 border-2 border-transparent hover:border-slate-100 transition-all cursor-pointer">
                                <div>
                                    <p className="text-sm font-black text-slate-900">{n.label}</p>
                                    <p className="text-xs font-bold text-slate-400">{n.desc}</p>
                                </div>
                                <div className="w-12 h-6 bg-emerald-400 rounded-full relative shadow-inner">
                                    <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full shadow-md" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Performance */}
                <div className="bg-amber-50 p-10 rounded-[2.5rem] border border-amber-100 shadow-sm space-y-8 group">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-white flex items-center justify-center text-amber-500 shadow-sm group-hover:scale-110 transition-transform">
                            <Zap className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-black text-amber-950">System Performance</h3>
                    </div>
                    <div className="p-8 rounded-2xl bg-white/50 border border-amber-100">
                        <div className="flex justify-between items-end mb-4">
                            <span className="text-sm font-black text-amber-950">Memory Usage</span>
                            <span className="text-xs font-black text-emerald-500">Normal</span>
                        </div>
                        <div className="h-3 w-full bg-amber-100 rounded-full overflow-hidden">
                            <div className="h-full w-[35%] bg-amber-400 rounded-full shadow-lg shadow-amber-400/20" />
                        </div>
                    </div>
                </div>

                <div className="flex justify-end pt-8">
                    <button className="h-16 px-12 rounded-full bg-slate-900 text-white font-black hover:scale-105 active:scale-95 transition-all shadow-xl shadow-slate-900/20 flex items-center gap-3">
                        <Save className="w-5 h-5" />
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    )
}
