// components/home/BestSellers.tsx
'use client'

import { ProductCard, Product } from '../products/ProductCard'
import { motion } from 'framer-motion'

interface BestSellersProps {
  products: Product[]
  onQuickView?: (product: Product) => void
}

export function BestSellers({ products, onQuickView }: BestSellersProps) {
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4)

  return (
    <section className="bg-cream py-16" id="bestsellers">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl sm:text-4xl font-bold text-text-dark"
          >
            Our Bestsellers
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-accent text-lg text-dusty-pink mt-2"
          >
            Flowers that found their forever homes
          </motion.p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
