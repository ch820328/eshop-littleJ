import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"

export default function CheckoutSuccessPage() {
    return (
        <div className="min-h-screen bg-[hsl(var(--background))] flex items-center justify-center p-4">
            <div className="glass-panel p-12 text-center max-w-lg w-full space-y-6 animate-in zoom-in duration-500">
                <div className="w-24 h-24 bg-[hsl(var(--accent))]/20 rounded-full flex items-center justify-center mx-auto text-[hsl(var(--accent))]">
                    <CheckCircle className="w-12 h-12" />
                </div>

                <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] font-[family-name:var(--font-outfit)]">
                    Order Confirmed!
                </h1>

                <p className="text-[hsl(var(--muted-foreground))] text-lg">
                    Thank you for your purchase. We&apos;ve received your order and will begin crafting your custom gift shortly.
                </p>

                <div className="pt-6">
                    <Link href="/">
                        <Button className="w-full h-12 text-lg rounded-xl shadow-lg">
                            Continue Shopping
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}
