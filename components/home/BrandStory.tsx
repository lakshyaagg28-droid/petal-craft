// components/home/BrandStory.tsx
'use client'

import { motion } from 'framer-motion'

export function BrandStory() {
  return (
    <section
      className="relative py-24 bg-cover bg-center overflow-hidden flex items-center justify-center min-h-[500px]"
      style={{
        backgroundImage: 'linear-gradient(rgba(45, 27, 27, 0.45), rgba(45, 27, 27, 0.45)), url("https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=1200&auto=format&fit=crop")',
      }}
      id="story"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full flex justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-center glass-card rounded-[2.5rem] p-8 sm:p-12 border border-white/40 shadow-2xl"
        >
          <span className="font-accent text-2xl text-dusty-pink font-semibold">Our Story</span>
          
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-dark mt-3 mb-6">
            Every Petal Placed with Purpose
          </h2>
          
          <p className="text-sm sm:text-base text-text-muted leading-relaxed mb-8">
            Petal & Craft was born out of a love for craftsmanship and a desire to create gifts that remain beautiful forever. Unlike fresh flowers that fade in days, our handmade crochet and pipe-cleaner blooms preserve your heartfelt messages for years. Each stem is meticulously designed and wrapped to perfection.
          </p>
          
          <a
            href="https://wa.me"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex px-8 py-3.5 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-white transition-all duration-300 font-semibold shadow-md"
          >
            Meet the Maker
          </a>
        </motion.div>
      </div>
    </section>
  )
}
