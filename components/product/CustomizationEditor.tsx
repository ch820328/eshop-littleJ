"use client"

import dynamic from "next/dynamic"
import CustomizationControls from "./CustomizationControls"
import { Button } from "@/components/ui/button"
import { useCustomizationStore } from "@/lib/store"
import { useToast } from "@/components/ui/use-toast"
import { Heart, Trash2, Sparkles } from "lucide-react"

// Dynamic import for Konva to avoid SSR issues
const CustomizationPreview = dynamic(() => import("./CustomizationPreview"), {
  ssr: false,
  loading: () => <div className="w-[500px] h-[500px] bg-muted animate-pulse rounded-[3rem]" />
})

interface CustomizationEditorProps {
  productImageUrl: string
  onSave: (customization: any) => void
}

export default function CustomizationEditor({ productImageUrl, onSave }: CustomizationEditorProps) {
  const { text, font, fontSize, position, scale, reset } = useCustomizationStore()
  const { toast } = useToast()

  const handleSave = () => {
    if (text.length > 20) {
      toast({
        title: "Too many letters! 🧸",
        description: "Please keep your message under 20 characters.",
        variant: "destructive"
      });
      return;
    }

    onSave({
      text,
      font,
      fontSize,
      position,
      scale,
      timestamp: new Date().toISOString()
    });

    toast({
      title: "Design Saved! ✨",
      description: "We've captured your beautiful design.",
    });
  }

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 items-start">
      {/* Visual Preview */}
      <div className="w-full max-w-[500px] mx-auto sticky top-24 p-4 bg-white/30 backdrop-blur-md rounded-[3.5rem] border border-white/50 shadow-2xl">
        <CustomizationPreview productImageUrl={productImageUrl} />
      </div>

      {/* Control Panel */}
      <div className="w-full space-y-8">
        <CustomizationControls />
        
        <div className="flex gap-4">
          <Button 
            onClick={handleSave} 
            className="sunny-button flex-1 h-20 text-2xl font-black"
          >
            <Heart className="w-8 h-8 mr-3 fill-current" />
            Keep this Design
          </Button>
          <Button 
            variant="outline" 
            onClick={reset} 
            className="rounded-full h-20 px-8 border-4 border-amber-100 bg-white/80 text-amber-900/50 hover:bg-destructive hover:text-white hover:border-destructive transition-all"
          >
            <Trash2 className="w-8 h-8" />
          </Button>
        </div>
        
        <p className="text-center text-sm font-bold text-amber-900/40 flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4" />
          Every piece is hand-checked by our artisans
        </p>
      </div>
    </div>
  )
}
