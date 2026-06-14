// components/layout/Header.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { ShoppingBag, Search, Heart, User, Menu, X } from 'lucide-react'
import { useCartStore } from '@/lib/store/cart'
import { useSession } from 'next-auth/react'

export function Header() {
  const pathname = usePathname()
  const { itemCount, setCartOpen } = useCartStore()
  const { data: session } = useSession()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  const isAdmin = session?.user && (session.user as any).role === 'admin'

  const navLinks = [
    { label: 'Shop All', href: '/products' },
    { label: 'Categories', href: '/#categories' },
    { label: 'Custom Order', href: '/#custom-order' },
    { label: 'Reviews', href: '/#reviews' },
    ...(isAdmin ? [{ label: 'Admin', href: '/admin' }] : []),
  ]

  return (
    <>
      <header
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-7xl transition-all duration-300 rounded-full border border-glass-border glass-panel shadow-md ${
          scrolled
            ? 'py-1 sm:py-1.5 bg-white/90 shadow-lg'
            : 'py-2.5 sm:py-3 bg-white/70 shadow-sm'
        }`}
      >
        <div className="mx-auto flex h-12 items-center justify-between px-6 sm:px-8">
          {/* Mobile Menu Toggle (Left on Mobile) */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-text-dark hover:text-dusty-pink p-2 transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {/* Logo (Center on Mobile, Left on Desktop) */}
          <div className="flex lg:flex-1 justify-center md:justify-start">
            <Link href="/" className="flex items-center space-x-2">
              <span className="font-accent text-2xl sm:text-3xl font-bold tracking-wide text-dusty-pink transition-colors">
                Petal & Craft
              </span>
            </Link>
          </div>

          {/* Desktop Nav Links (Center on Desktop) */}
          <nav className="hidden md:flex md:space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold transition-colors hover:text-dusty-pink ${
                  pathname === link.href ? 'text-dusty-pink font-bold' : 'text-text-muted'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Header Action Icons (Right) */}
          <div className="flex flex-1 items-center justify-end space-x-3 sm:space-x-4">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className="text-text-muted hover:text-dusty-pink p-2 transition-colors"
              aria-label="Search"
            >
              <Search size={19} />
            </button>

            {/* Wishlist Link */}
            <Link
              href="/account?tab=wishlist"
              className="text-text-muted hover:text-dusty-pink p-2 transition-colors relative hidden sm:block"
              aria-label="Wishlist"
            >
              <Heart size={19} />
            </Link>

            {/* Account Icon */}
            <Link
              href="/account"
              className="text-text-muted hover:text-dusty-pink p-2 transition-colors"
              aria-label="Account"
            >
              <User size={19} />
            </Link>

            {/* Cart Trigger */}
            <button
              onClick={() => setCartOpen(true)}
              className="text-text-muted hover:text-dusty-pink p-2 transition-colors relative"
              aria-label="Shopping Cart"
            >
              <ShoppingBag size={19} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-rose text-[9px] font-bold text-white animate-bounce shadow-sm">
                  {itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden glass-panel border border-glass-border rounded-3xl absolute top-[68px] left-0 right-0 w-full p-5 space-y-3.5 z-50 animate-fade-in shadow-xl">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 text-sm font-semibold rounded-xl hover:bg-blush transition-colors ${
                  pathname === link.href ? 'text-dusty-pink bg-blush font-bold' : 'text-text-muted'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Full Screen Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-text-dark/40 p-4 pt-24 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-2xl glass-panel p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setSearchOpen(false)}
              className="absolute top-4 right-4 text-text-light hover:text-text-dark"
            >
              <X size={20} />
            </button>
            <h3 className="font-display text-lg font-semibold text-text-dark mb-4">Search Products</h3>
            <div className="relative">
              <input
                type="text"
                autoFocus
                placeholder="Search bouquets, flowers, occasions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`
                    setSearchOpen(false)
                  }
                }}
                className="w-full rounded-xl border border-rose bg-cream px-4 py-3 pl-11 text-base text-text-dark focus:outline-none focus:ring-2 focus:ring-dusty-pink"
              />
              <Search className="absolute top-3.5 left-4 text-text-light" size={20} />
            </div>
            
            <div className="mt-4">
              <p className="text-xs font-semibold text-text-light uppercase tracking-wider mb-2">Suggested Searches</p>
              <div className="flex flex-wrap gap-2">
                {['Crochet Rose', 'Lavender Bouquet', 'Anniversary Hamper', 'Tulip Pot'].map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setSearchQuery(term)
                      window.location.href = `/products?search=${encodeURIComponent(term)}`
                      setSearchOpen(false)
                    }}
                    className="px-3 py-1.5 rounded-full bg-blush text-xs font-medium text-text-muted hover:bg-rose hover:text-text-dark transition-colors"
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
