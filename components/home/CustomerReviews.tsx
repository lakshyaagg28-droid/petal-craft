// components/home/CustomerReviews.tsx
'use client'

import { Star, Quote } from 'lucide-react'
import { motion } from 'framer-motion'

export interface Review {
  id: string
  rating: number
  title?: string | null
  comment: string
  userName: string
  userCity?: string | null
  product?: {
    name: string
  } | null
}

interface CustomerReviewsProps {
  reviews: Review[]
}

export function CustomerReviews({ reviews }: CustomerReviewsProps) {
  return (
    <section className="bg-blush/30 py-16" id="reviews">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-display text-3xl font-bold text-text-dark">Love Stems Here</h2>
          <p className="font-accent text-lg text-dusty-pink mt-1">What our customers say</p>
        </div>

        {/* Reviews Carousel/List */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {reviews.map((rev, i) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card border border-rose/30 rounded-3xl p-6 relative flex flex-col justify-between"
            >
              <Quote className="absolute top-4 right-4 text-rose/20 h-10 w-10 pointer-events-none" />
              
              <div>
                {/* Rating */}
                <div className="flex text-amber-400 mb-3.5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={14}
                      className={idx < rev.rating ? 'fill-current' : 'text-text-light/30'}
                    />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-sm text-text-dark italic leading-relaxed mb-6 font-medium">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author */}
              <div className="border-t border-rose/10 pt-4 flex items-center justify-between">
                <div>
                  <h4 className="font-display text-sm font-bold text-text-dark">{rev.userName}</h4>
                  <p className="text-[10px] font-semibold text-text-light">{rev.userCity || 'India'}</p>
                </div>
                {rev.product && (
                  <span className="text-[9px] font-bold bg-rose/25 text-text-dark px-2.5 py-1 rounded-full uppercase">
                    {rev.product.name.split(' ')[0]} Bouquet
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
