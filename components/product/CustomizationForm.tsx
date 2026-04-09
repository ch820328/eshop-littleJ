"use client"

import { useState, useEffect } from "react"
import { Upload, Type, Check } from "lucide-react"
import { calculateCustomPrice } from "@/app/actions/product"
import { cn } from "@/lib/utils"

interface CustomizationFormProps {
    basePrice: number
    onPriceUpdate: (price: number) => void
    onCustomizationChange?: (customization: { text?: string, hasImage?: boolean }) => void
}

export default function CustomizationForm({ basePrice, onPriceUpdate, onCustomizationChange }: CustomizationFormProps) {
    const [text, setText] = useState("")
    const [hasImage, setHasImage] = useState(false)

    useEffect(() => {
        const updatePrice = async () => {
            const price = await calculateCustomPrice(basePrice, { text, hasImage })
            onPriceUpdate(price)
            if (onCustomizationChange) {
                onCustomizationChange({ text, hasImage })
            }
        }
        updatePrice()
    }, [text, hasImage, basePrice, onPriceUpdate, onCustomizationChange])

    return (
        <div className="space-y-6 p-8 bg-white/70 backdrop-blur-md rounded-[2rem] border border-white shadow-xl shadow-[hsl(var(--primary))/20]">
            <h3 className="text-xl font-bold flex items-center gap-3 text-[hsl(var(--secondary-foreground))] font-[family-name:var(--font-outfit)]">
                <div className="p-2 bg-[hsl(var(--accent))/20] rounded-full text-[hsl(var(--accent))]">
                    <Type className="w-5 h-5" />
                </div>
                Personalize It
            </h3>

            {/* Text Input */}
            <div className="space-y-3">
                <label className="text-sm font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider">
                    Baby&apos;s Name / Text
                </label>
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="e.g. Oliver"
                    className="w-full px-6 py-4 rounded-2xl border-2 border-[hsl(var(--input))] bg-white/50 dark:bg-black/20 focus:bg-white dark:focus:bg-black/40 focus:ring-4 focus:ring-[hsl(var(--accent))/20] focus:border-[hsl(var(--accent))] outline-none transition-all text-lg placeholder:text-[hsl(var(--muted-foreground))/50]"
                />
            </div>

            {/* Image Upload Simulation */}
            <div className="space-y-3">
                <label className="text-sm font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider">
                    Upload Design (Optional)
                </label>
                <div
                    onClick={() => setHasImage(!hasImage)}
                    className={cn(
                        "cursor-pointer border-3 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center transition-all gap-3 group",
                        hasImage
                            ? "border-[hsl(var(--accent))] bg-[hsl(var(--accent))/10]"
                            : "border-[hsl(var(--input))] hover:border-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))/5]"
                    )}
                >
                    {hasImage ? (
                        <>
                            <div className="p-3 bg-[hsl(var(--accent))] rounded-full text-white shadow-lg">
                                <Check className="w-6 h-6" />
                            </div>
                            <span className="text-base font-bold text-[hsl(var(--accent-foreground))]">Image Selected</span>
                            <span className="text-xs text-[hsl(var(--muted-foreground))] font-medium">(Click to remove)</span>
                        </>
                    ) : (
                        <>
                            <div className="p-3 bg-[hsl(var(--muted))] rounded-full text-[hsl(var(--muted-foreground))] group-hover:scale-110 transition-transform">
                                <Upload className="w-6 h-6" />
                            </div>
                            <span className="text-base font-medium text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(var(--accent-foreground))] transition-colors">Click to upload image</span>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
