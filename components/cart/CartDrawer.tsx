// components/cart/CartDrawer.tsx
'use client'

import { useCartStore } from '@/lib/store/cart'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, Plus, Minus, Trash2, ShieldCheck, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export function CartDrawer() {
  const { items, isCartOpen, setCartOpen, updateQty, removeItem, total, itemCount } = useCartStore()
  const [coupon, setCoupon] = useState('')
  const [discount, setDiscount] = useState(0)

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault()
    if (coupon.toLowerCase() === 'petal10') {
      setDiscount(total * 0.1)
      setCoupon('')
    } else {
      setCoupon('')
    }
  }

  // Prevent background scroll when cart is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isCartOpen])

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-text-dark/40 backdrop-blur-xs"
          />

          {/* Sliding Side Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 right-0 top-0 z-50 flex h-full w-full flex-col bg-cream border-l border-rose/30 shadow-2xl md:max-w-md"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-rose/10 p-5 bg-blush/20">
              <span className="font-display text-base font-bold text-text-dark flex items-center gap-2">
                <ShoppingBag size={18} className="text-dusty-pink" />
                Shopping Bag ({itemCount})
              </span>
              <button
                onClick={() => setCartOpen(false)}
                className="p-1 rounded-full hover:bg-rose/20 text-text-muted transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-grow overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="text-center py-20 space-y-4 max-w-xs mx-auto">
                  <ShoppingBag className="mx-auto text-rose/30" size={48} />
                  <h3 className="font-display text-lg font-bold text-text-dark">Your bag is empty</h3>
                  <p className="text-xs text-text-muted leading-relaxed">
                    Add standard crochet arrangements, clay pots, or customized hampers to start showing your love.
                  </p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="px-6 py-2.5 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-text-dark text-xs font-semibold transition-colors"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-3 bg-ivory rounded-2xl border border-rose/10 hover:border-rose/30 transition-all duration-300 shadow-sm"
                  >
                    {/* Image */}
                    <img
                      src={item.product.images?.[0]}
                      alt={item.product.name}
                      className="w-16 h-20 rounded-xl object-cover flex-shrink-0"
                    />

                    {/* Meta Info */}
                    <div className="flex-grow min-w-0 flex flex-col justify-between py-0.5">
                      <div>
                        <h4 className="font-display text-xs sm:text-sm font-bold text-text-dark truncate">
                          {item.product.name}
                        </h4>
                        <div className="flex items-center gap-1.5 text-[10px] text-text-muted mt-0.5 font-medium">
                          <span className="bg-blush px-1.5 py-0.5 rounded uppercase">{item.size}</span>
                          <span className="bg-lavender px-1.5 py-0.5 rounded capitalize">{item.color}</span>
                        </div>
                      </div>

                      {/* Stepper and Delete */}
                      <div className="flex items-center justify-between gap-4 mt-2">
                        <div className="flex items-center border border-rose/30 bg-cream rounded-full px-2 h-7 gap-3">
                          <button
                            onClick={() => updateQty(item.id, item.quantity - 1)}
                            className="text-text-muted hover:text-text-dark text-xs font-bold"
                          >
                            <Minus size={10} />
                          </button>
                          <span className="font-mono text-xs font-semibold text-text-dark">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQty(item.id, item.quantity + 1)}
                            className="text-text-muted hover:text-text-dark text-xs font-bold"
                          >
                            <Plus size={10} />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-text-light hover:text-rose p-1 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-right py-0.5">
                      <span className="font-mono text-xs font-bold text-text-dark">
                        ₹{item.price * item.quantity}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Calculator */}
            {items.length > 0 && (
              <div className="border-t border-rose/10 p-5 bg-blush/10 space-y-4">
                {/* Coupon Input */}
                {discount === 0 ? (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Coupon: try PETAL10"
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      className="flex-grow h-9 px-3 rounded-lg border border-rose/30 bg-white text-xs focus:outline-none focus:ring-1 focus:ring-rose text-text-dark"
                    />
                    <button
                      type="submit"
                      className="px-4 h-9 rounded-lg bg-dusty-pink text-white hover:bg-rose hover:text-text-dark text-xs font-bold transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                ) : (
                  <div className="flex justify-between items-center text-xs font-semibold text-sage">
                    <span>10% Discount Coupon Applied</span>
                    <button onClick={() => setDiscount(0)} className="text-rose text-[10px] underline">
                      Remove
                    </button>
                  </div>
                )}

                {/* Subtotals */}
                <div className="space-y-1.5 text-xs text-text-muted border-b border-rose/10 pb-3">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono">₹{total}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sage">
                      <span>Discount</span>
                      <span className="font-mono">-₹{discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="font-mono">
                      {total >= 999 ? 'FREE' : '₹99'}
                    </span>
                  </div>
                </div>

                {/* Total */}
                <div className="flex justify-between items-baseline">
                  <span className="font-display text-sm font-bold text-text-dark">Estimated Total</span>
                  <span className="font-mono text-lg font-bold text-dusty-pink">
                    ₹{total - discount + (total >= 999 ? 0 : 99)}
                  </span>
                </div>

                {/* Secure Badge */}
                <div className="flex items-center justify-center gap-1.5 text-[10px] text-text-light font-semibold">
                  <ShieldCheck size={14} className="text-sage" /> SSL Secure Razorpay Payments
                </div>

                {/* Checkout Trigger */}
                <Link
                  href="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="w-full h-12 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-text-dark font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  Proceed to Checkout <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
