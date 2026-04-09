"use client"

import { signIn } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Shield, AlertCircle } from "lucide-react"
import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
    const [error, setError] = useState<string | null>(null)
    const [isPending, startTransition] = useTransition()
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError(null)
        const formData = new FormData(e.currentTarget)
        const email = formData.get("email") as string
        const password = formData.get("password") as string

        startTransition(async () => {
            try {
                const result = await signIn("credentials", {
                    email,
                    password,
                    redirect: false,
                })

                if (result?.error) {
                    setError("Invalid credentials. Please try again.")
                } else {
                    router.push("/")
                    router.refresh()
                }
            } catch {
                setError("Something went wrong. Please try again later.")
            }
        })
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 to-orange-50/50 p-4">
            <div className="bg-white/80 backdrop-blur-xl border border-white/60 shadow-2xl rounded-[3rem] w-full max-w-md p-10 space-y-10 animate-in zoom-in duration-500">
                <div className="text-center space-y-4">
                    <div className="h-16 w-16 bg-amber-400 rounded-2xl flex items-center justify-center text-white mx-auto shadow-xl shadow-amber-400/20">
                        <Shield className="w-8 h-8" />
                    </div>
                    <div className="space-y-1">
                        <h1 className="text-4xl font-black text-amber-950 tracking-tighter">Welcome Back</h1>
                        <p className="text-amber-900/60 font-medium">Sign in to your Little.J account</p>
                    </div>
                </div>

                {error && (
                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-rose-50 text-rose-600 border border-rose-100 animate-in fade-in slide-in-from-top-2">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        <p className="text-sm font-bold">{error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="space-y-6">
                        <div className="space-y-3">
                            <label className="text-xs font-black text-amber-900/40 uppercase tracking-widest pl-1">Identifier</label>
                            <Input 
                                name="email" 
                                type="text" 
                                placeholder="root or email@example.com" 
                                required 
                                disabled={isPending}
                                className="h-16 rounded-2xl border-2 border-amber-100 bg-white/50 focus:border-amber-400 focus:ring-4 focus:ring-amber-400/10 transition-all font-bold px-6"
                            />
                        </div>
                        <div className="space-y-3">
                            <label className="text-xs font-black text-amber-900/40 uppercase tracking-widest pl-1">Password</label>
                            <Input 
                                name="password" 
                                type="password" 
                                required 
                                disabled={isPending}
                                className="h-16 rounded-2xl border-2 border-amber-100 bg-white/50 focus:border-amber-400 focus:ring-4 focus:ring-amber-400/10 transition-all font-bold px-6"
                            />
                        </div>
                    </div>

                    <Button 
                        type="submit" 
                        disabled={isPending}
                        className="w-full h-16 text-lg font-black rounded-full shadow-2xl shadow-amber-500/20 hover:shadow-amber-500/40 transition-all hover:-translate-y-1 bg-amber-500 hover:bg-amber-600 text-white border-0 disabled:opacity-50"
                    >
                        {isPending ? "Signing in..." : "Sign In"}
                    </Button>
                </form>

                <p className="text-center text-xs font-black text-amber-900/20 uppercase tracking-widest">
                    Secured by Little.J Auth
                </p>
            </div>
        </div>
    )
}
