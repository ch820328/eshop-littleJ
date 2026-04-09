"use client"

import { useState } from "react"
import { updateOrderPayment } from "@/app/actions/order"
import { Button } from "@/components/ui/button"
import { useToast } from "@/components/ui/use-toast"
import { UploadCloud, CheckCircle2, CreditCard } from "lucide-react"

export default function PaymentUploadForm({ orderId }: { orderId: string }) {
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [transferInfo, setTransferInfo] = useState({
    accountLast5: "",
    amount: "",
    date: new Date().toISOString().split('T')[0]
  })
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const result = await updateOrderPayment(orderId, transferInfo)
      if (result.success) {
        setSubmitted(true)
        toast({
          title: "Payment Info Submitted! 🎊",
          description: "We'll verify your transfer and update your order soon.",
        })
      } else {
        throw new Error(result.error)
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "Please try again or contact support.",
      })
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="p-8 rounded-[2rem] bg-emerald-50 border-2 border-emerald-100 flex flex-col items-center text-center space-y-4 animate-in zoom-in duration-500">
        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-emerald-500 shadow-xl shadow-emerald-500/10">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div>
          <h4 className="text-xl font-black text-emerald-950 uppercase tracking-tight">Payment Submitted</h4>
          <p className="text-sm font-bold text-emerald-600/60 uppercase tracking-widest">Awaiting Admin Verification</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8 rounded-[2rem] bg-amber-50 border-2 border-amber-200 shadow-xl shadow-amber-200/20 space-y-8">
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-2xl bg-amber-400 flex items-center justify-center text-white">
          <CreditCard className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-black text-amber-950 uppercase tracking-tight">Transfer Verification</h3>
          <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest leading-none">Complete your order by submitting proof</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-amber-900/40 uppercase tracking-widest px-2">Account Last 5 Digits</label>
            <input
              required
              maxLength={5}
              placeholder="12345"
              className="w-full h-14 rounded-2xl border-2 border-amber-100 bg-white px-6 text-lg font-black text-amber-950 focus:border-amber-400 outline-none transition-all"
              value={transferInfo.accountLast5}
              onChange={(e) => setTransferInfo({...transferInfo, accountLast5: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-amber-900/40 uppercase tracking-widest px-2">Transfer Date</label>
            <input
              required
              type="date"
              className="w-full h-14 rounded-2xl border-2 border-amber-100 bg-white px-6 text-lg font-black text-amber-950 focus:border-amber-400 outline-none transition-all"
              value={transferInfo.date}
              onChange={(e) => setTransferInfo({...transferInfo, date: e.target.value})}
            />
          </div>
        </div>

        <div className="p-6 border-2 border-dashed border-amber-200 rounded-2xl bg-white/50 flex flex-col items-center justify-center gap-3 group hover:border-amber-400 transition-colors cursor-pointer">
          <UploadCloud className="w-8 h-8 text-amber-300 group-hover:text-amber-500 transition-colors" />
          <p className="text-xs font-bold text-amber-900/40 uppercase tracking-widest">Upload Receipt (Optional)</p>
          <input type="file" className="hidden" />
        </div>

        <Button 
          type="submit" 
          disabled={loading}
          className="w-full h-16 rounded-full bg-amber-950 text-white font-black text-lg shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
        >
          {loading ? "Submitting..." : "Submit Payment Info"}
        </Button>
      </form>
    </div>
  )
}
