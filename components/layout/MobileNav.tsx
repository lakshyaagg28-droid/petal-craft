// components/layout/MobileNav.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Home, ShoppingBag, Search, Heart, User, X } from 'lucide-react'
import { motion } from 'framer-motion'

export function MobileNav() {
  const pathname = usePathname()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const tabs = [
    { label: 'Home', icon: Home, href: '/' },
    { label: 'Shop', icon: ShoppingBag, href: '/products' },
    { label: 'Search', icon: Search, href: '#search-trigger', onClick: () => setSearchOpen(true) },
    { label: 'Wishlist', icon: Heart, href: '/account?tab=wishlist' },
    { label: 'Account', icon: User, href: '/account' },
  ]

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[rgba(226,232,240,0.8)] bg-[rgba(255,255,255,0.85)] pb-safe-bottom backdrop-blur-md shadow-[0_-4px_20px_rgba(59,130,246,0.06)] md:hidden">
        <div className="flex h-16 items-center justify-around px-2">
          {tabs.map((tab) => {
            const isActive = tab.href !== '#search-trigger' && (
              tab.href === '/' ? pathname === '/' : pathname.startsWith(tab.href.split('?')[0])
            )
            
            const content = (
              <div className="relative flex flex-col items-center justify-center py-2 w-12 text-center">
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-bubble"
                    className="absolute inset-0 z-0 rounded-2xl bg-rose/20"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <tab.icon
                  size={20}
                  className={`z-10 transition-transform duration-200 ${
                    isActive ? 'scale-110 text-dusty-pink' : 'text-text-muted hover:text-dusty-pink'
                  }`}
                />
                <span
                  className={`z-10 mt-1 text-[10px] font-medium tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-text-dark font-semibold' : 'text-text-light'
                  }`}
                >
                  {tab.label}
                </span>
              </div>
            )

            if (tab.onClick) {
              return (
                <button
                  key={tab.label}
                  onClick={tab.onClick}
                  className="focus:outline-none"
                  aria-label={tab.label}
                >
                  {content}
                </button>
              )
            }

            return (
              <Link
                key={tab.label}
                href={tab.href}
                className="focus:outline-none"
                aria-label={tab.label}
              >
                {content}
              </Link>
            )
          })}
        </div>
      </div>

      {/* Full Screen Search Overlay for Mobile */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-text-dark/40 p-4 pt-16 backdrop-blur-sm">
          <div className="relative w-full max-w-sm rounded-2xl glass-panel p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setSearchOpen(false)}
              className="absolute top-4 right-4 text-text-light hover:text-text-dark"
            >
              <X size={20} />
            </button>
            <h3 className="font-display text-base font-semibold text-text-dark mb-3">Search Products</h3>
            <div className="relative">
              <input
                type="text"
                autoFocus
                placeholder="Search bouquets, flowers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`
                    setSearchOpen(false)
                  }
                }}
                className="w-full rounded-xl border border-rose bg-cream px-3 py-2.5 pl-9 text-sm text-text-dark focus:outline-none focus:ring-2 focus:ring-dusty-pink"
              />
              <Search className="absolute top-3 left-3 text-text-light" size={16} />
            </div>
            
            <div className="mt-4">
              <p className="text-[10px] font-semibold text-text-light uppercase tracking-wider mb-2">Populer</p>
              <div className="flex flex-wrap gap-1.5">
                {['Crochet', 'Tulip Pot', 'Lavender', 'Hamper'].map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setSearchQuery(term)
                      window.location.href = `/products?search=${encodeURIComponent(term)}`
                      setSearchOpen(false)
                    }}
                    className="px-2.5 py-1 rounded-full bg-blush text-[10px] font-medium text-text-muted hover:bg-rose hover:text-white transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
