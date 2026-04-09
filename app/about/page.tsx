import { Sun, Heart, Sparkles, ShieldCheck } from "lucide-react"

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white py-20 pb-40 overflow-hidden">
            <div className="container relative mx-auto px-6 max-w-4xl">
                {/* Hero */}
                <div className="text-center space-y-8 mb-24 animate-in slide-in-from-bottom-10">
                    <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-amber-50 text-amber-600 text-sm font-black uppercase tracking-widest border border-amber-100 shadow-sm">
                        <Sparkles className="w-5 h-5" />
                        Our Sunny Story
                    </div>
                    <h1 className="text-6xl font-black text-amber-950 tracking-tight leading-tight">
                        Crafting Memories, <br />
                        One Small Detail at a Time.
                    </h1>
                    <p className="text-xl text-amber-900/50 font-medium leading-relaxed max-w-2xl mx-auto">
                        Little.J started with a single thought: how can we make the first moments of a child&apos;s life even more magical?
                    </p>
                </div>

                {/* Content Grid */}
                <div className="grid md:grid-cols-2 gap-12 items-center mb-32">
                    <div className="relative group">
                        <div className="aspect-[4/5] rounded-[3rem] bg-gradient-to-br from-amber-100 to-orange-100 shadow-2xl relative overflow-hidden flex items-center justify-center p-12">
                           <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,#f59e0b_0%,transparent_70%)]" />
                           <Sun className="w-40 h-40 text-amber-500/20 group-hover:scale-110 transition-transform duration-700" />
                        </div>
                    </div>
                    <div className="space-y-8">
                        <h3 className="text-3xl font-black text-amber-950">Nurtured with Excellence.</h3>
                        <p className="text-lg text-amber-900/60 leading-relaxed font-medium">
                            Every piece in the Little.J collection is more than a product; it&apos;s a celebration. We hand-select materials that are as gentle as a mother&apos;s touch and as durable as a child&apos;s curiosity.
                        </p>
                        <div className="grid grid-cols-2 gap-6 pt-4">
                            <div className="space-y-4">
                              <Heart className="w-10 h-10 text-amber-400 stroke-[3]" />
                              <h5 className="font-black text-amber-950">Hand-Picked Love</h5>
                            </div>
                            <div className="space-y-4">
                              <ShieldCheck className="w-10 h-10 text-amber-400 stroke-[3]" />
                              <h5 className="font-black text-amber-950">Safety First</h5>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Closing Message */}
                <div className="bg-amber-400/5 rounded-[4rem] p-16 text-center space-y-8 relative overflow-hidden border border-amber-100">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
                    <h2 className="text-4xl font-black text-amber-950">For the Sunshines in our Lives.</h2>
                    <p className="text-lg text-amber-900/50 font-medium max-w-xl mx-auto">
                        Whether it&apos;s a first spoon or a tiny heirloom, we believe in the power of the personal touch. Join us on our journey to make the world a little sunnier.
                    </p>
                </div>
            </div>
        </div>
    )
}
