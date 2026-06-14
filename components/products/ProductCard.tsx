// components/products/ProductCard.tsx
'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, Star, ShoppingCart, Eye } from 'lucide-react'
import { useCartStore } from '@/lib/store/cart'
import { useWishlistStore } from '@/lib/store/wishlist'
import { toast } from 'react-hot-toast'
import { useState } from 'react'

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  salePrice?: number | null
  images: string[]
  colors: string[]
  sizes: { label: string; price: number; stock: number }[]
  isFeatured: boolean
  isCustomizable: boolean
  isBestSeller: boolean
  isNewArrival: boolean
  rating: number
  reviewCount: number
  occasion?: string[]
  seoTitle?: string | null
  seoDescription?: string | null
  categoryId: string
  category?: { name: string; slug: string }
}

interface ProductCardProps {
  product: Product
  variant?: 'grid' | 'featured' | 'compact'
  onQuickView?: (product: Product) => void
}

export function ProductCard({ product, variant = 'grid', onQuickView }: ProductCardProps) {
  const { addItem } = useCartStore()
  const { toggleItem, items: wishlistItems } = useWishlistStore()
  const [hovered, setHovered] = useState(false)

  const isWishlisted = wishlistItems.includes(product.slug)

  // Fallback images
  const mainImage = product.images?.[0] || 'https://images.unsplash.com/photo-1596436889106-be35e843f974?q=80&w=600&auto=format&fit=crop'
  const hoverImage = product.images?.[1] || mainImage

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    // Add default first size and color
    const defaultSize = product.sizes?.[0]?.label || 'Standard'
    const defaultColor = product.colors?.[0] || 'Mixed'
    
    addItem(product, defaultSize, defaultColor, 1)
    toast.success(`Added ${product.name} to cart!`)
  }

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleItem(product.slug)
    if (isWishlisted) {
      toast.success('Removed from wishlist')
    } else {
      toast.success('Added to wishlist!')
    }
  }

  const handleQuickViewClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (onQuickView) {
      onQuickView(product)
    } else {
      // fallback redirects to detail page
      window.location.href = `/products/${product.slug}`
    }
  }

  if (variant === 'compact') {
    return (
      <Link href={`/products/${product.slug}`} className="flex items-center gap-4 bg-ivory/80 rounded-xl p-3 border border-rose/10 hover:border-rose/30 transition-all duration-300">
        <img
          src={mainImage}
          alt={product.name}
          className="w-16 h-20 rounded-lg object-cover flex-shrink-0"
        />
        <div className="flex-grow min-w-0">
          <p className="font-display text-sm font-semibold text-text-dark truncate">{product.name}</p>
          <p className="text-xs text-text-muted">{product.category?.name || 'Handmade'}</p>
          <p className="font-mono text-xs font-semibold text-dusty-pink mt-1">
            ₹{product.salePrice || product.price}
          </p>
        </div>
      </Link>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col rounded-3xl bg-ivory border border-rose/25 overflow-hidden transition-all duration-300 shadow-[0_4px_20px_rgba(232,165,181,0.08)] hover:shadow-[0_12px_40px_rgba(232,165,181,0.2)] hover:-translate-y-1"
    >
      {/* Product Image Section */}
      <Link href={`/products/${product.slug}`} className="relative block aspect-[4/5] overflow-hidden">
        {/* Badges Container */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 pointer-events-none">
          {product.isBestSeller && (
            <span className="px-2.5 py-1 text-[9px] font-bold text-text-dark bg-rose rounded-full uppercase tracking-wider shadow-sm">
              Best Seller
            </span>
          )}
          {product.isNewArrival && (
            <span className="px-2.5 py-1 text-[9px] font-bold text-white bg-dusty-pink rounded-full uppercase tracking-wider shadow-sm">
              New
            </span>
          )}
          {product.isCustomizable && (
            <span className="px-2.5 py-1 text-[9px] font-bold text-text-dark bg-lavender rounded-full uppercase tracking-wider shadow-sm">
              Customizable
            </span>
          )}
          {product.salePrice && (
            <span className="px-2.5 py-1 text-[9px] font-bold text-white bg-sage rounded-full uppercase tracking-wider shadow-sm">
              Sale
            </span>
          )}
        </div>

        {/* Wishlist button */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/80 backdrop-blur-xs text-text-muted hover:text-rose border border-rose/20 transition-all duration-300 hover:scale-110 shadow-sm"
          aria-label="Add to Wishlist"
        >
          <Heart
            size={18}
            className={`transition-colors ${isWishlisted ? 'fill-rose text-rose' : 'text-text-muted'}`}
          />
        </button>

        {/* Image Crossfade */}
        <div className="relative w-full h-full">
          <img
            src={mainImage}
            alt={product.name}
            className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
              hovered && hoverImage !== mainImage ? 'opacity-0' : 'opacity-100'
            }`}
          />
          {hoverImage !== mainImage && (
            <img
              src={hoverImage}
              alt={`${product.name} Alternate`}
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-out group-hover:scale-105 ${
                hovered ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>

        {/* Quick View Button overlay on desktop hover */}
        <div className="hidden md:flex absolute inset-0 bg-text-dark/15 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 items-center justify-center gap-3">
          <button
            onClick={handleQuickViewClick}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-text-dark shadow-md hover:bg-rose hover:text-text-dark transition-all duration-200 hover:scale-105"
            aria-label="Quick View"
          >
            <Eye size={18} />
          </button>
          <button
            onClick={handleAddToCart}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-dusty-pink text-white shadow-md hover:bg-rose hover:text-text-dark transition-all duration-200 hover:scale-105"
            aria-label="Add to Cart"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </Link>

      {/* Info Content Section */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Category chip */}
        <span className="text-[10px] font-bold text-text-light uppercase tracking-wider">
          {product.category?.name || 'Handmade Floral'}
        </span>

        {/* Product Name */}
        <Link href={`/products/${product.slug}`} className="mt-1 block flex-grow">
          <h3 className="font-display text-base font-bold text-text-dark hover:text-dusty-pink transition-colors leading-tight line-clamp-1">
            {product.name}
          </h3>
        </Link>

        {/* Star rating */}
        <div className="mt-1.5 flex items-center gap-1.5">
          <div className="flex text-amber-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={12}
                className={i < Math.floor(product.rating) ? 'fill-current' : 'text-text-light/30'}
              />
            ))}
          </div>
          <span className="text-[10px] font-semibold text-text-muted">({product.reviewCount})</span>
        </div>

        {/* Price & Cart row */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="font-mono text-sm font-bold text-text-dark">
              ₹{product.salePrice || product.price}
            </span>
            {product.salePrice && (
              <span className="font-mono text-[11px] text-text-light line-through">
                ₹{product.price}
              </span>
            )}
          </div>

          {/* Mobile Cart Trigger button (Always visible on mobile) */}
          <button
            onClick={handleAddToCart}
            className="md:hidden flex h-8 px-3 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-text-dark transition-colors items-center justify-center gap-1.5 text-xs font-semibold"
          >
            <ShoppingCart size={12} /> Add
          </button>
        </div>
      </div>
    </motion.div>
  )
}
