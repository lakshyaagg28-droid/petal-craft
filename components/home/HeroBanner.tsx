// components/home/HeroBanner.tsx
'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'
import { useEffect, useState } from 'react'

export function HeroBanner() {
  const [petals, setPetals] = useState<Array<{ id: number; left: string; delay: string; duration: string; size: number }>>([])

  useEffect(() => {
    // Generate 15 random petals
    const newPetals = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 8}s`,
      duration: `${6 + Math.random() * 6}s`,
      size: 15 + Math.random() * 20
    }))
    setPetals(newPetals)
  }, [])

  return (
    <section className="relative min-h-[90svh] overflow-hidden bg-gradient-to-b from-blush/40 to-cream flex items-center pt-8 pb-16">
      {/* Ambient Petal Particle System */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {petals.map((petal) => (
          <svg
            key={petal.id}
            className="absolute text-rose/50 fill-current animate-petal-fall"
            style={{
              left: petal.left,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
              width: `${petal.size}px`,
              height: `${petal.size}px`,
              top: '-10%'
            }}
            viewBox="0 0 24 24"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose/20 text-xs font-semibold text-text-dark border border-rose/30 shadow-sm"
            >
              <Sparkles size={14} className="text-dusty-pink fill-dusty-pink animate-spin" />
              100% Handcrafted Premium Floral Gifting
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-text-dark leading-[1.15]"
            >
              Handcrafted with <span className="font-accent text-dusty-pink block sm:inline text-5xl sm:text-6xl lg:text-7xl">Love</span>, <br />
              Gifted with <span className="underline decoration-rose decoration-wavy underline-offset-8">Heart</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base sm:text-lg text-text-muted leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              Discover our signature crochet bouquets, flower pots, and bespoke gift hampers designed to stay beautiful forever. Every petal, stem, and wrap is individually crafted by hand.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <Link
                href="/products"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-white transition-all duration-300 font-semibold shadow-md shadow-rose/25 flex items-center justify-center gap-2 group"
              >
                Shop Collection
                <ArrowRight size={16} className="transform transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="#custom-order"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full border-2 border-rose text-text-dark hover:bg-blush hover:border-dusty-pink transition-colors duration-300 font-semibold flex items-center justify-center"
              >
                Custom Order
              </a>
            </motion.div>

            {/* Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-text-muted text-xs font-semibold"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sage/40 text-sage">✓</span>
                Free Delivery Above ₹999
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sage/40 text-sage">✓</span>
                Eco-Friendly Soft Materials
              </div>
            </motion.div>
          </div>

          {/* Right Parallax Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="lg:col-span-5 relative flex justify-center"
          >
            {/* Background design accents */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-rose/20 to-lavender/30 rounded-[3rem] blur-2xl transform rotate-6 max-w-sm mx-auto" />
            
            <div className="relative glass-card rounded-[2.5rem] p-4 max-w-sm sm:max-w-md shadow-xl border border-white/60">
              <img
                src="https://images.unsplash.com/photo-1596436889106-be35e843f974?q=80&w=600&auto=format&fit=crop"
                alt="Premium Crochet Bouquet"
                className="rounded-[2rem] w-full aspect-[4/5] object-cover"
              />
              
              {/* Floating tag */}
              <div className="absolute -bottom-4 -left-4 glass-panel px-4 py-2.5 rounded-2xl flex items-center gap-2 border border-rose/30 shadow-md">
                <span className="h-2 w-2 rounded-full bg-sage animate-ping" />
                <span className="text-xs font-bold text-text-dark">100% Artisan Handmade</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
