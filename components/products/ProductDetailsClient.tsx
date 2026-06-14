// components/products/ProductDetailsClient.tsx
'use client'

import { useState, useEffect, useRef } from 'react'
import { Product, ProductCard } from './ProductCard'
import { useCartStore } from '@/lib/store/cart'
import { useWishlistStore } from '@/lib/store/wishlist'
import { toast } from 'react-hot-toast'
import { Heart, Star, ShoppingBag, MessageCircle, ChevronDown, Check } from 'lucide-react'
import Link from 'next/link'
import useEmblaCarousel from 'embla-carousel-react'

interface ProductDetailsClientProps {
  product: Product
  relatedProducts: Product[]
}

export function ProductDetailsClient({ product, relatedProducts }: ProductDetailsClientProps) {
  const { addItem } = useCartStore()
  const { toggleItem, items: wishlistItems } = useWishlistStore()

  // Selectors State
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0]?.label || 'Standard')
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || 'Mixed')
  const [quantity, setQuantity] = useState(1)
  const [activeImgIdx, setActiveImgIdx] = useState(0)

  // Accordions open status
  const [descOpen, setDescOpen] = useState(true)
  const [careOpen, setCareOpen] = useState(false)
  
  // Sticky bar visible state
  const [showStickyBar, setShowStickyBar] = useState(false)
  const buyButtonRef = useRef<HTMLButtonElement>(null)

  // Embla setup for gallery (mobile swipe)
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.on('select', () => {
      setActiveImgIdx(emblaApi.selectedScrollSnap())
    })
  }, [emblaApi])

  // Scroll listener to toggle sticky add-to-cart bar
  useEffect(() => {
    const handleScroll = () => {
      if (!buyButtonRef.current) return
      const rect = buyButtonRef.current.getBoundingClientRect()
      // Show sticky bar when the main buy button scrolls out of view (top)
      setShowStickyBar(rect.bottom < 0)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isWishlisted = wishlistItems.includes(product.slug)

  // Price calculations based on size
  const sizeConfig = product.sizes?.find(s => s.label === selectedSize) as any
  const currentPrice = sizeConfig ? (sizeConfig.salePrice || sizeConfig.price) : (product.salePrice || product.price)
  const originalPrice = sizeConfig ? sizeConfig.price : product.price
  const hasSale = sizeConfig ? !!sizeConfig.salePrice : !!product.salePrice

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor, quantity)
    toast.success(`Added ${quantity}x ${product.name} (${selectedSize}, ${selectedColor}) to cart!`)
  }

  const handleBuyNow = () => {
    addItem(product, selectedSize, selectedColor, quantity)
    window.location.href = '/checkout'
  }

  return (
    <div className="bg-cream min-h-screen pb-24">
      {/* Product Details Section */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Swipeable image gallery */}
          <div className="lg:col-span-7 space-y-4">
            {/* Main Image Viewport */}
            <div className="embla overflow-hidden rounded-[2.5rem] bg-ivory border border-rose/25 relative aspect-[4/5] max-w-lg mx-auto w-full" ref={emblaRef}>
              <div className="embla__container flex h-full">
                {product.images.map((img, idx) => (
                  <div key={idx} className="embla__slide flex-shrink-0 w-full h-full relative">
                    <img
                      src={img}
                      alt={`${product.name} gallery image ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              
              {/* Wishlist overlay */}
              <button
                onClick={() => {
                  toggleItem(product.slug)
                  toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist!')
                }}
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/80 backdrop-blur-xs text-text-muted hover:text-rose border border-rose/20 shadow-sm"
              >
                <Heart size={20} className={isWishlisted ? 'fill-rose text-rose' : ''} />
              </button>
            </div>

            {/* Thumbnail Navigation */}
            <div className="flex justify-center gap-3 max-w-lg mx-auto">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setActiveImgIdx(idx)
                    emblaApi?.scrollTo(idx)
                  }}
                  className={`h-16 w-16 rounded-2xl overflow-hidden border-2 transition-all ${
                    idx === activeImgIdx ? 'border-dusty-pink scale-105' : 'border-rose/20'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Pricing & selector details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <span className="px-2.5 py-1 text-[9px] font-bold text-text-dark bg-rose rounded-full uppercase tracking-wider">
                {product.category?.name || 'Handmade'}
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-text-dark">{product.name}</h1>
              
              {/* Stars review rating */}
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < Math.floor(product.rating) ? 'fill-current' : 'text-text-light/30'}
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-text-muted">
                  {product.rating} ({product.reviewCount} customer reviews)
                </span>
              </div>
            </div>

            <hr className="border-rose/10" />

            {/* Price section */}
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-3xl font-bold text-text-dark">₹{currentPrice}</span>
              {hasSale && (
                <span className="font-mono text-base text-text-light line-through">₹{originalPrice}</span>
              )}
              {hasSale && (
                <span className="text-xs font-bold text-sage bg-sage/20 px-2 py-0.5 rounded-md">
                  Save {Math.round(((originalPrice - currentPrice) / originalPrice) * 100)}%
                </span>
              )}
            </div>

            {/* Sizes selector chips */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="space-y-2.5">
                <span className="block text-xs font-bold text-text-dark uppercase">Select Size</span>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((sizeObj) => (
                    <button
                      key={sizeObj.label}
                      onClick={() => setSelectedSize(sizeObj.label)}
                      className={`px-4 py-2.5 rounded-2xl text-xs font-semibold border transition-all ${
                        selectedSize === sizeObj.label
                          ? 'bg-dusty-pink text-white border-dusty-pink shadow-sm scale-[1.01]'
                          : 'bg-white text-text-muted border-rose/20'
                      }`}
                    >
                      {sizeObj.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colors selector swatches */}
            {product.colors && product.colors.length > 0 && (
              <div className="space-y-2.5">
                <span className="block text-xs font-bold text-text-dark uppercase">Available Colors</span>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((col) => {
                    const isSelected = selectedColor === col
                    return (
                      <button
                        key={col}
                        onClick={() => setSelectedColor(col)}
                        className={`px-3 py-2 rounded-2xl text-xs font-semibold border flex items-center gap-1.5 transition-colors ${
                          isSelected
                            ? 'bg-dusty-pink text-white border-dusty-pink'
                            : 'bg-white text-text-muted border-rose/20'
                        }`}
                      >
                        {isSelected && <Check size={12} />}
                        {col}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Quantity Stepper & Add to Cart button */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              {/* Stepper */}
              <div className="flex h-12 w-32 items-center justify-between border border-rose/30 bg-white rounded-full px-3">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="text-text-muted hover:text-text-dark h-8 w-8 flex items-center justify-center text-lg font-bold"
                >
                  -
                </button>
                <span className="font-mono text-sm font-semibold text-text-dark">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="text-text-muted hover:text-text-dark h-8 w-8 flex items-center justify-center text-lg font-bold"
                >
                  +
                </button>
              </div>

              {/* Add CTA */}
              <button
                ref={buyButtonRef}
                onClick={handleAddToCart}
                className="flex-grow h-12 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <ShoppingBag size={16} /> Add to Cart
              </button>

              {/* Buy Now */}
              <button
                onClick={handleBuyNow}
                className="px-6 h-12 rounded-full border-2 border-rose text-text-dark hover:bg-blush font-semibold text-sm transition-colors"
              >
                Buy Now
              </button>
            </div>

            <hr className="border-rose/10" />

            {/* Collapsible Info Cards */}
            <div className="space-y-3">
              {/* Description */}
              <div className="border border-rose/25 rounded-2xl bg-white overflow-hidden">
                <button
                  onClick={() => setDescOpen(!descOpen)}
                  className="w-full flex items-center justify-between p-4 text-left font-display font-bold text-sm text-text-dark"
                >
                  <span>Description & Story</span>
                  <ChevronDown size={16} className={`transition-transform duration-300 ${descOpen ? 'rotate-180' : ''}`} />
                </button>
                {descOpen && (
                  <div className="px-4 pb-4 text-xs sm:text-sm text-text-muted leading-relaxed border-t border-rose/10 pt-3">
                    {product.description}
                  </div>
                )}
              </div>

              {/* Care Instructions */}
              <div className="border border-rose/25 rounded-2xl bg-white overflow-hidden">
                <button
                  onClick={() => setCareOpen(!careOpen)}
                  className="w-full flex items-center justify-between p-4 text-left font-display font-bold text-sm text-text-dark"
                >
                  <span>Care Instructions</span>
                  <ChevronDown size={16} className={`transition-transform duration-300 ${careOpen ? 'rotate-180' : ''}`} />
                </button>
                {careOpen && (
                  <div className="px-4 pb-4 text-xs sm:text-sm text-text-muted leading-relaxed border-t border-rose/10 pt-3 space-y-1.5">
                    <p>• Avoid exposing to direct rain, moisture, or damp storage locations.</p>
                    <p>• Keep away from extended periods of harsh direct sunlight to preserve yarn dye.</p>
                    <p>• Clean off accumulated dust gently using a standard lint roller or a hair dryer on low cold settings.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="bg-blush/25 py-12 border-t border-rose/10 mt-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h3 className="font-display text-xl font-bold text-text-dark mb-8">Related Products</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Mobile Sticky bottom cart bar */}
      {showStickyBar && (
        <div className="fixed bottom-16 left-0 right-0 z-40 border-t border-rose/30 bg-ivory/95 backdrop-blur-md px-4 py-3 shadow-[0_-4px_20px_rgba(59,130,246,0.06)] flex items-center justify-between gap-4 md:hidden">
          <div className="min-w-0">
            <span className="block text-[10px] font-bold text-text-light truncate">{product.name}</span>
            <span className="font-mono text-sm font-bold text-text-dark">₹{currentPrice}</span>
            <span className="text-[10px] text-text-muted font-medium ml-1">({selectedSize})</span>
          </div>

          <button
            onClick={handleAddToCart}
            className="px-5 py-2.5 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-white transition-colors font-semibold text-xs flex items-center gap-1.5 shadow-sm"
          >
            <ShoppingBag size={12} /> Add to Cart
          </button>
        </div>
      )}
    </div>
  )
}
