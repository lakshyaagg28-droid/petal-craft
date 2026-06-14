// components/home/CustomOrderCTA.tsx
'use client'

import { useState } from 'react'
import { CustomOrderForm } from '../products/CustomOrderForm'
import { Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export function CustomOrderCTA() {
  const [wizardOpen, setWizardOpen] = useState(false)

  return (
    <section
      className="bg-gradient-to-r from-lavender via-cream to-blush py-16 border-y border-rose/10"
      id="custom-order"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-rose/30 text-rose"
        >
          <Sparkles size={20} className="fill-rose" />
        </motion.div>
        
        <div className="space-y-2 max-w-2xl mx-auto">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-text-dark">
            Can't find exactly what you're looking for?
          </h2>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            Tell us your dream bouquet, select your favorite flower stitches, color themes, wrapping styles, and budget range — our skilled artisans will weave it specifically for you.
          </p>
        </div>

        <div className="pt-2">
          <button
            onClick={() => setWizardOpen(true)}
            className="px-8 py-4 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-white font-semibold text-sm transition-all duration-300 shadow-md shadow-rose/25"
          >
            Start Custom Order
          </button>
        </div>

        {/* Wizard Form Sheets */}
        <CustomOrderForm open={wizardOpen} onOpenChange={setWizardOpen} />
      </div>
    </section>
  )
}
