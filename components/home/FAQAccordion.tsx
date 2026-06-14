// components/home/FAQAccordion.tsx
'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'How long does it take to make and deliver a bouquet?',
      answer: 'Standard handmade products are prepared and shipped within 1–2 business days. Delivery across major Indian cities takes 3–5 business days. Custom orders can take an additional 2 days to design. You can track progress in real-time in your account panel.'
    },
    {
      question: 'Can I choose custom color palettes or shapes?',
      answer: 'Absolutely! Our Custom Order Wizard allows you to select specific flower preferences (roses, tulips, lavenders, daisies) and colors (classical reds, mixed pastels, custom shades). We work with you directly via WhatsApp to ensure it matches your dream vision.'
    },
    {
      question: 'How do I care for my crochet or pipe cleaner flowers?',
      answer: 'Unlike fresh flowers, handmade floral arrangements require minimal care! Simply keep them away from direct water, damp locations, and direct sunlight for extended periods to prevent colors from fading. Use a soft lint roller or gentle hair dryer on cold/low speed to clean off dust.'
    },
    {
      question: 'What payment options do you support?',
      answer: 'We support all major payment types via Razorpay integration: UPI (Google Pay, PhonePe, Paytm), Visa/Mastercard Cards, Net Banking, and select digital wallets. Cash on Delivery (COD) is available on standard collections for eligible pin codes.'
    }
  ]

  return (
    <section className="bg-cream py-16" id="faq">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-dark">Care & Ordering FAQ</h2>
          <p className="text-xs text-text-muted mt-1">Everything you need to know about our craftsmanship</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className="border border-rose/25 rounded-2xl bg-ivory overflow-hidden transition-shadow duration-300 hover:shadow-sm"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-display font-bold text-sm sm:text-base text-text-dark focus:outline-none"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={18}
                    className={`text-text-muted transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-dusty-pink' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-0 border-t border-rose/10 text-xs sm:text-sm text-text-muted leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
