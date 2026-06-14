// components/home/OccasionChips.tsx
'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

export function OccasionChips() {
  const router = useRouter()
  const [activeChip, setActiveChip] = useState<string | null>(null)

  const occasions = [
    { label: '🎂 Birthday', slug: 'birthday' },
    { label: '💍 Anniversary', slug: 'anniversary' },
    { label: '💝 Valentine', slug: 'valentine' },
    { label: "👩 Mother's Day", slug: 'mothers-day' },
    { label: '🎁 Custom Order', slug: 'custom' },
  ]

  const handleChipClick = (slug: string) => {
    setActiveChip(slug)
    if (slug === 'custom') {
      const el = document.getElementById('custom-order')
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    } else {
      router.push(`/products?occasion=${slug}`)
    }
  }

  return (
    <div className="w-full bg-cream py-4 border-b border-rose/10 md:hidden">
      <div className="mx-auto max-w-7xl px-4">
        <p className="text-[10px] font-bold text-text-light uppercase tracking-wider mb-2">Shop By Occasion</p>
        <div className="no-scrollbar flex gap-3 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-1">
          {occasions.map((occasion) => {
            const isActive = activeChip === occasion.slug
            return (
              <button
                key={occasion.slug}
                onClick={() => handleChipClick(occasion.slug)}
                className={`snap-center flex-shrink-0 h-11 px-5 rounded-full text-xs font-semibold flex items-center justify-center transition-all duration-300 ${
                  isActive
                    ? 'bg-dusty-pink text-white border-2 border-dusty-pink shadow-md'
                    : 'bg-ivory text-text-muted border border-rose/30 hover:border-dusty-pink'
                }`}
              >
                {occasion.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
