// components/home/WhyChooseUs.tsx
'use client'

import { motion } from 'framer-motion'
import { Flower, Palette, Truck, HeartHandshake } from 'lucide-react'

export function WhyChooseUs() {
  const features = [
    {
      icon: Flower,
      title: '100% Handmade',
      description: 'Each petal, leaf, and stem is woven by hand with exceptional precision by skilled artisans.',
      color: 'bg-rose/10 text-rose border-rose/20'
    },
    {
      icon: Palette,
      title: 'Fully Customizable',
      description: 'Choose your color combinations, sizes, wrapping paper styles, or card themes to match your vision.',
      color: 'bg-lavender/40 text-text-muted border-lavender/50'
    },
    {
      icon: Truck,
      title: 'Careful Shipping',
      description: 'Wrapped in multi-layered protective cardboard packaging to ensure your bouquets arrive safely.',
      color: 'bg-sage/20 text-sage border-sage/30'
    },
    {
      icon: HeartHandshake,
      title: 'Personalized Touch',
      description: 'Add a handwritten wax-sealed greeting card and bespoke packaging options for a memorable unboxing.',
      color: 'bg-blush/40 text-text-dark border-blush/60'
    }
  ]

  return (
    <section className="bg-cream py-16" id="why-us">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-display text-3xl font-bold text-text-dark">Why Petal & Craft?</h2>
          <p className="text-sm text-text-muted mt-2">We build lasting memories with handmade precision</p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`p-6 rounded-3xl border flex flex-col items-center text-center glass-card hover:scale-[1.01] transition-transform duration-300`}
            >
              <div className={`p-4 rounded-2xl mb-4 border ${feat.color}`}>
                <feat.icon size={24} />
              </div>
              <h3 className="font-display text-base font-bold text-text-dark mb-2">{feat.title}</h3>
              <p className="text-xs text-text-muted leading-relaxed">{feat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
