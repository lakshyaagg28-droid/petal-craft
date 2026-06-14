// components/home/CategoryGrid.tsx
'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

export function CategoryGrid() {
  const categories = [
    {
      title: 'Crochet Bouquets',
      image: 'https://images.unsplash.com/photo-1596436889106-be35e843f974?q=80&w=600&auto=format&fit=crop',
      href: '/products?category=crochet-bouquets',
      span: 'lg:col-span-2 lg:row-span-2'
    },
    {
      title: 'Pipe Cleaner Flowers',
      image: 'https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?q=80&w=600&auto=format&fit=crop',
      href: '/products?category=pipe-cleaner',
      span: ''
    },
    {
      title: 'Flower Pots',
      image: 'https://images.unsplash.com/photo-1520763185298-1b434c919102?q=80&w=600&auto=format&fit=crop',
      href: '/products?category=flower-pots',
      span: ''
    },
    {
      title: 'Birthday Bouquets',
      image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=600&auto=format&fit=crop',
      href: '/products?occasion=birthday',
      span: ''
    },
    {
      title: 'Anniversary Special',
      image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=600&auto=format&fit=crop',
      href: '/products?occasion=anniversary',
      span: ''
    },
  ]

  return (
    <section className="bg-blush/30 py-16" id="categories">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-display text-3xl font-bold text-text-dark">Shop by Category</h2>
          <p className="text-sm text-text-muted mt-2">Find the perfect handmade arrangement for every space & feeling</p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[180px] sm:auto-rows-[220px]">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative rounded-3xl overflow-hidden group shadow-sm border border-rose/10 ${cat.span}`}
            >
              <Link href={cat.href} className="absolute inset-0">
                {/* Image overlay gradient */}
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-text-dark/80 via-text-dark/20 to-transparent transition-opacity duration-300 group-hover:from-text-dark/90" />
                
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover transition-transform duration-750 ease-out group-hover:scale-105"
                />
                
                {/* Title */}
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <p className="font-display text-base sm:text-lg lg:text-xl font-bold text-white tracking-wide">
                    {cat.title}
                  </p>
                  <span className="text-[10px] text-rose font-semibold flex items-center gap-1 opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    Explore Collection →
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
