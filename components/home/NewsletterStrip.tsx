// components/home/NewsletterStrip.tsx
'use client'

import { useState } from 'react'
import { Send, CheckCircle } from 'lucide-react'
import { toast } from 'react-hot-toast'

export function NewsletterStrip() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    
    // Simulate API call
    setSubmitted(true)
    toast.success('Successfully subscribed! check your inbox for 10% off coupon code.')
    setEmail('')
  }

  return (
    <section className="bg-rose/15 border-y border-rose/20 py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-xl mx-auto space-y-4">
          <h2 className="font-display text-2xl font-bold text-text-dark">Join the Petal Club</h2>
          <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
            Subscribe to receive styling guides, maker stories, new crochet arrivals, and enjoy <span className="font-bold text-text-dark">10% OFF</span> on your first order.
          </p>

          {submitted ? (
            <div className="flex items-center justify-center gap-2 text-sage font-semibold text-sm py-2">
              <CheckCircle size={18} /> Thank you! Welcome to the Petal & Craft family.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 mt-4 max-w-md mx-auto">
              <input
                type="email"
                required
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow h-11 px-4 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink text-text-dark"
              />
              <button
                type="submit"
                className="h-11 px-6 rounded-xl bg-dusty-pink text-white hover:bg-rose hover:text-white font-semibold text-sm transition-colors flex items-center justify-center gap-1.5 shadow-sm"
              >
                Subscribe <Send size={14} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
