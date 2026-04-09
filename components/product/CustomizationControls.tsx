"use client"

import { useCustomizationStore } from '@/lib/store'
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Type, Sparkles, MoveHorizontal, Maximize2 } from "lucide-react"

export default function CustomizationControls() {
  const { text, font, fontSize, color, scale, setText, setFont, setFontSize, setScale } = useCustomizationStore()

  return (
    <div className="space-y-8 p-10 bg-white/60 backdrop-blur-2xl rounded-[3rem] border border-white shadow-[0_32px_64px_-16px_rgba(38,92,50,0.1)]">
      <h3 className="text-2xl font-black flex items-center gap-3 text-amber-950/80">
        <div className="p-2 bg-amber-400 rounded-full text-white shadow-lg shadow-amber-400/30">
          <Sparkles className="w-6 h-6" />
        </div>
        Your Piece, Your Story
      </h3>

      {/* Text Input */}
      <div className="space-y-3">
        <Label htmlFor="engraving-text" className="text-sm font-black uppercase tracking-[0.15em] text-amber-900/40">
          Name or Message
        </Label>
        <Input
          id="engraving-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="E.g. Olivia 🧸"
          className="h-16 px-8 rounded-2xl border-4 border-amber-50 focus:border-amber-400 focus:ring-amber-400/20 transition-all text-xl font-bold bg-white/50 placeholder:text-amber-900/20 shadow-inner"
        />
      </div>

      {/* Font Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <Label className="text-sm font-black uppercase tracking-[0.15em] text-amber-900/40 flex items-center gap-2">
            <Type className="w-4 h-4" /> Font Style
          </Label>
          <Select value={font} onValueChange={setFont}>
            <SelectTrigger className="h-14 rounded-2xl border-2 border-amber-100 bg-white/50 text-lg font-bold">
              <SelectValue placeholder="Select font" />
            </SelectTrigger>
            <SelectContent className="rounded-2xl border-2">
              <SelectItem value="Inter">Classic Round</SelectItem>
              <SelectItem value="Playfair Display">Elegant Script</SelectItem>
              <SelectItem value="Dancing Script">Playful Handwriting</SelectItem>
              <SelectItem value="Courier New">Retro Type</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Size Slider */}
        <div className="space-y-3">
          <Label className="text-sm font-black uppercase tracking-[0.15em] text-amber-900/40 flex items-center gap-2">
            <Maximize2 className="w-4 h-4" /> Font Size: {fontSize}px
          </Label>
          <div className="pt-2 px-2">
            <Slider 
               value={[fontSize]} 
               onValueChange={(val) => setFontSize(val[0])} 
               min={12} 
               max={48} 
               step={1} 
            />
          </div>
        </div>
      </div>

      {/* Scale Slider */}
      <div className="space-y-3 pt-2">
        <Label className="text-sm font-black uppercase tracking-[0.15em] text-amber-900/40 flex items-center gap-2">
          <MoveHorizontal className="w-4 h-4" /> Size Adjustment: {scale.toFixed(1)}x
        </Label>
        <div className="pt-2 px-2">
          <Slider 
             value={[scale]} 
             onValueChange={(val) => setScale(val[0])} 
             min={0.5} 
             max={2} 
             step={0.1} 
          />
        </div>
      </div>
      
      <p className="text-xs font-bold text-amber-900/30 text-center uppercase tracking-widest pt-4">
        Hand-crafted in Taiwan with ♡
      </p>
    </div>
  )
}
