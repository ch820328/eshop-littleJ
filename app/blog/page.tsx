import Link from "next/link"
import { Sun, Heart, Coffee, Camera } from "lucide-react"

export default function BlogPage() {
    return (
        <div className="bg-amber-50/30 min-h-screen pt-24 pb-20">
            <div className="container">
                <div className="max-w-4xl mx-auto space-y-12">
                    <div className="text-center space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm font-black uppercase tracking-widest">
                            <Sun className="w-4 h-4" />
                            Mom Life Blog
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black text-amber-950 tracking-tighter">
                            Sunny Stories & <br /> Gentle Parenting
                        </h1>
                        <p className="text-xl text-amber-900/60 font-medium">
                            Coming soon: A warm corner for sharing the sweet, messy, and magical moments of motherhood.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="p-8 rounded-[2.5rem] bg-white border-2 border-amber-100 shadow-xl shadow-amber-400/5 space-y-6">
                            <div className="h-16 w-16 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-500">
                                <Heart className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-black text-amber-950">Nurturing Hearts</h3>
                            <p className="text-amber-900/60 font-medium">
                                Stay tuned for our first series about mindful gifting and creating lasting childhood memories.
                            </p>
                        </div>

                        <div className="p-8 rounded-[2.5rem] bg-amber-400 text-white shadow-xl shadow-amber-400/30 space-y-6">
                            <div className="h-16 w-16 rounded-2xl bg-white/20 flex items-center justify-center text-white">
                                <Camera className="w-8 h-8" />
                            </div>
                            <h3 className="text-2xl font-black">Sunny Snapshots</h3>
                            <p className="text-white/80 font-medium">
                                We are preparing a gallery of real Little.J families and their heartwarming stories.
                            </p>
                        </div>
                    </div>

                    <div className="text-center mt-12">
                        <Link 
                            href="/" 
                            className="inline-flex h-14 items-center px-10 rounded-full bg-amber-950 text-white font-black hover:scale-105 active:scale-95 transition-all shadow-xl shadow-amber-950/20"
                        >
                            Back to Sunshine
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
