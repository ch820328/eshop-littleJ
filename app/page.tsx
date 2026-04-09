import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Heart, ShieldCheck, Sparkles, MessageCircle, Leaf, Gift, Sun } from "lucide-react"
import ProductCard from "@/components/product/ProductCard"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-12 pb-24 lg:pt-20 lg:pb-32 overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50/50">
        <div className="container relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text Content */}
            <div className="max-w-xl space-y-10 animate-in slide-in-from-left-10 duration-1000">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-amber-100 text-sm font-black text-amber-600 shadow-sm shadow-amber-200/20 uppercase tracking-widest">
                <Sparkles className="w-4 h-4 fill-current" />
                Premium Baby Boutique
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter text-amber-950 leading-[0.95]">
                Crafted with <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">
                  Motherly Love,
                </span> <br />
                Personalized for You.
              </h1>

              <p className="text-lg md:text-xl text-amber-900/60 font-medium leading-relaxed">
                Create timeless memories with our hand-finished, customizable baby treasures. The perfect gift for life&apos;s most precious new beginnings.
              </p>

              <div className="flex flex-wrap gap-4 pt-6">
                <Link href="/products">
                  <Button className="h-16 px-10 text-lg font-black rounded-full shadow-2xl shadow-amber-500/20 hover:shadow-amber-500/40 transition-all hover:-translate-y-1 bg-amber-500 hover:bg-amber-600 text-white border-0">
                    Explore Collection
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" className="h-16 px-10 text-lg font-black rounded-full border-2 border-amber-200 hover:bg-white text-amber-700 bg-white/30 backdrop-blur-sm">
                    Our Story
                  </Button>
                </Link>
              </div>

              <div className="flex items-center gap-6 pt-8">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-12 w-12 rounded-full border-4 border-white bg-amber-100 overflow-hidden shadow-sm">
                      <Image 
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=mom${i}`} 
                        alt="Happy Parent" 
                        width={48} 
                        height={48} 
                      />
                    </div>
                  ))}
                </div>
                <p className="text-sm font-black text-amber-900/40 tracking-wider uppercase">
                  Trusted by 2,000+ Families
                </p>
              </div>
            </div>

            {/* Right: Cinematic Imagery */}
            <div className="relative animate-in zoom-in-95 duration-1000 delay-300">
              <div className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl shadow-amber-900/10 border-[12px] border-white rotate-2 hover:rotate-0 transition-all duration-700">
                <Image 
                  src="/images/hero_lifestyle.png" 
                  alt="Little J Premium Gift" 
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              {/* Badge Overlay */}
              <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2rem] shadow-2xl border border-amber-50 animate-bounce-slow">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-amber-400 flex items-center justify-center text-white">
                    <Heart className="w-8 h-8 fill-white" />
                  </div>
                  <div>
                    <p className="text-lg font-black text-amber-950">Hand-Finished</p>
                    <p className="text-sm font-bold text-amber-500 uppercase">Quality Guaranteed</p>
                  </div>
                </div>
              </div>
              {/* Accents */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-400/10 rounded-full blur-3xl" />
            </div>
          </div>
        </div>

        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-400/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
      </section>

      {/* Featured Products Section */}
      <section className="py-32 bg-white">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20 animate-in fade-in duration-1000">
            <div className="space-y-4">
              <span className="text-amber-500 font-black uppercase tracking-[0.3em] text-xs">Curated for Joy</span>
              <h2 className="text-4xl md:text-5xl font-black text-amber-950 tracking-tighter leading-none">
                Customer Favorites
              </h2>
            </div>
            <Link href="/products" className="group flex items-center gap-3 text-sm font-black uppercase tracking-widest text-amber-900/40 hover:text-amber-500 transition-colors">
              View All Collection
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              { id: "cm8o9v3f10002j7m3yv3f1000", name: "Signature Memory Box", price: "85.00", category: "Keepsake", tag: "Hot", isCustomizable: true },
              { id: "cm8o9v3f10003j7m3yv3f2000", name: "Cotton Nurture Blanket", price: "45.00", category: "Essentials", tag: "New" },
              { id: "cm8o9v3f10004j7m3yv3f3000", name: "Sweet Dreams Soother", price: "32.00", category: "Bedtime", tag: "Classic" }
            ].map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Parental Love & Trust Section */}
      <section className="py-32 bg-amber-50/50 relative overflow-hidden">
        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: Leaf, title: "Eco-Friendly", desc: "Safe, sustainable materials for a green future." },
              { icon: ShieldCheck, title: "Safety Tested", desc: "Exceeding international baby safety standards." },
              { icon: Gift, title: "Premium Gifting", desc: "Luxurious packaging for an unforgettable unboxing." },
              { icon: MessageCircle, title: "Parent Care", desc: "Dedicated support for all your gifting needs." }
            ].map((feature, i) => (
              <div key={i} className="space-y-6 group">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-xl shadow-amber-200/20 flex items-center justify-center text-amber-500 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <feature.icon className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-black text-amber-950">{feature.title}</h3>
                  <p className="text-sm font-medium text-amber-900/40 leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Accents */}
        <Sun className="absolute -bottom-20 -right-20 w-80 h-80 text-amber-100/50" />
      </section>
    </div>
  );
}
