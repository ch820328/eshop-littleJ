"use client"

import { useActionState, useState, useEffect, useRef } from "react"
import { createProduct, updateProduct } from "@/app/actions/product"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { UploadCloud, X, Camera, Sparkles } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import Image from "next/image"

interface ActionState {
  success: boolean;
  error?: string | null;
  product?: any;
}

const initialState: ActionState = {
  success: false,
  error: null,
}

interface ProductUploadFormProps {
  product?: any;
  onCancel?: () => void;
  onSuccess?: () => void;
}

export function ProductUploadForm({ product, onCancel, onSuccess }: ProductUploadFormProps) {
  const isEditing = !!product
  
  // Dynamic action handler
  const boundAction = isEditing 
    ? updateProduct.bind(null, product.id) 
    : createProduct
    
  const [state, formAction, isPending] = useActionState(boundAction, initialState)
  const { toast } = useToast()
  
  const [preview, setPreview] = useState<string | null>(product?.imageUrl || null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (state.success) {
      toast({
        title: isEditing ? "Treasures Refined! ✨" : "New Treasure Published! 🎊",
        description: isEditing ? `${product.name} has been updated.` : "The new product is now live in the sunny collection.",
      })
      if (onSuccess) onSuccess()
    } else if (state.error) {
      toast({
        title: "Operation Failed",
        description: state.error,
        variant: "destructive",
      })
    }
  }, [state, toast, isEditing, product, onSuccess])

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <form action={formAction} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
            {isEditing ? <Sparkles className="w-5 h-5 text-amber-500" /> : <Camera className="w-5 h-5 text-slate-400" />}
            {isEditing ? `Edit ${product.name}` : "Upload Treasure"}
        </h3>
        {isEditing && (
            <Button variant="ghost" size="icon" onClick={onCancel} className="h-8 w-8 rounded-full">
                <X className="w-5 h-5" />
            </Button>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="name" className="text-slate-700 font-black uppercase tracking-widest text-[10px] px-1">Product Name</Label>
        <Input id="name" name="name" defaultValue={product?.name} placeholder="e.g. Sunny Silver Spoon" required className="rounded-2xl border-2 border-slate-100 h-14 focus:border-amber-400 transiton-all" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="sku" className="text-slate-700 font-black uppercase tracking-widest text-[10px] px-1">SKU / Unique ID</Label>
        <Input id="sku" name="sku" defaultValue={product?.sku} placeholder="e.g. SV-SPOON-01" required className="rounded-2xl border-2 border-slate-100 h-14 focus:border-amber-400 transiton-all" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="originalPrice" className="text-slate-700 font-black uppercase tracking-widest text-[10px] px-1">Base Price</Label>
          <Input id="originalPrice" name="originalPrice" type="number" step="0.01" defaultValue={Number(product?.originalPrice || 0)} placeholder="100.00" required className="rounded-2xl border-2 border-slate-100 h-14" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="memberPrice" className="text-slate-700 font-black uppercase tracking-widest text-[10px] px-1">Member Price</Label>
          <Input id="memberPrice" name="memberPrice" type="number" step="0.01" defaultValue={Number(product?.memberPrice || 0)} placeholder="95.00" required className="rounded-2xl border-2 border-slate-100 h-14" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="currentStock" className="text-slate-700 font-black uppercase tracking-widest text-[10px] px-1">Inventory Count</Label>
        <Input id="currentStock" name="currentStock" type="number" defaultValue={product?.currentStock} placeholder="50" required className="rounded-2xl border-2 border-slate-100 h-14" />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description" className="text-slate-700 font-black uppercase tracking-widest text-[10px] px-1">Story & Details</Label>
        <textarea 
            id="description" 
            name="description" 
            defaultValue={product?.description}
            placeholder="Describe the magic of this piece..." 
            className="w-full min-h-[120px] rounded-2xl border-2 border-slate-100 p-4 text-sm focus:border-amber-400 outline-none transition-all"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-slate-700 font-black uppercase tracking-widest text-[10px] px-1">Product Gallery</Label>
        <div className="relative group">
            {preview ? (
                <div className="relative h-48 w-full rounded-2xl overflow-hidden border-2 border-slate-100">
                    <Image src={preview} alt="Preview" fill className="object-cover" />
                    <button 
                        type="button"
                        onClick={() => {
                            setPreview(null)
                            if (fileInputRef.current) fileInputRef.current.value = ""
                        }}
                        className="absolute top-2 right-2 h-8 w-8 bg-black/50 text-white rounded-full flex items-center justify-center backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        <X className="w-4 h-4" />
                    </button>
                    <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                    >
                        <UploadCloud className="w-8 h-8 text-white animate-bounce" />
                    </div>
                </div>
            ) : (
                <label className="border-2 border-dashed border-slate-200 rounded-2xl h-48 flex flex-col items-center justify-center gap-3 hover:border-amber-400 hover:bg-amber-50/30 transition-all cursor-pointer group">
                    <div className="h-12 w-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-amber-500 group-hover:scale-110 transition-all">
                        <UploadCloud className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Select Product Photo</span>
                </label>
            )}
            <input 
                ref={fileInputRef}
                id="image" 
                name="image" 
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleImageChange}
            />
        </div>
      </div>

      <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
        <input 
            type="checkbox" 
            id="isCustomizable" 
            name="isCustomizable" 
            value="true" 
            defaultChecked={product?.isCustomizable}
            className="w-5 h-5 rounded-md border-slate-300 text-amber-500 focus:ring-amber-500" 
        />
        <Label htmlFor="isCustomizable" className="font-bold text-slate-700 text-xs uppercase tracking-tight">Enable Custom Engraving</Label>
      </div>

      <div className="flex gap-4">
          {isEditing && (
              <Button type="button" variant="outline" onClick={onCancel} className="flex-1 h-14 rounded-2xl border-2 font-black uppercase text-xs tracking-widest">
                  Cancel
              </Button>
          )}
          <Button type="submit" disabled={isPending} className="flex-[2] h-14 rounded-2xl bg-slate-900 border-none hover:bg-slate-800 text-amber-400 font-black text-xs uppercase tracking-widest shadow-xl shadow-slate-900/10">
            {isPending ? "Syncing..." : isEditing ? "Save Selection" : "Publish Treasure"}
          </Button>
      </div>
    </form>
  )
}
