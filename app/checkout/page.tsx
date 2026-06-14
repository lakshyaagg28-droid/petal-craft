// app/checkout/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { useCartStore } from '@/lib/store/cart'
import { useSession } from 'next-auth/react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { toast } from 'react-hot-toast'
import ReactConfetti from 'react-confetti'
import { ShieldCheck, Lock, ShoppingBag, CreditCard, Sparkles, AlertCircle } from 'lucide-react'

const checkoutSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Phone must be at least 10 digits'),
  address: z.string().min(5, 'Provide complete delivery address'),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  pincode: z.string().min(6, 'Pincode must be 6 digits')
})

type CheckoutData = z.infer<typeof checkoutSchema>

export default function CheckoutPage() {
  const { items, total, itemCount, clearCart } = useCartStore()
  const { data: session } = useSession()
  const [showConfetti, setShowConfetti] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentStep, setPaymentStep] = useState<'idle' | 'authorizing' | 'success'>('idle')

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<CheckoutData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: session?.user?.name || '',
      email: session?.user?.email || '',
      phone: '',
      address: '',
      city: '',
      state: '',
      pincode: ''
    }
  })

  // Autofill session details
  useEffect(() => {
    if (session?.user) {
      if (session.user.name) setValue('name', session.user.name)
      if (session.user.email) setValue('email', session.user.email)
    }
  }, [session, setValue])

  const shipping = total >= 999 ? 0 : 99
  const grandTotal = total + shipping

  const onSubmit = async (data: CheckoutData) => {
    if (items.length === 0) {
      toast.error('Your cart is empty!')
      return
    }

    setIsProcessing(true)
    setPaymentStep('authorizing')

    // Simulate Razorpay Gateway authorization
    setTimeout(async () => {
      setPaymentStep('success')
      
      try {
        const response = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            userId: (session?.user as any)?.id || null,
            customerName: data.name,
            customerEmail: data.email,
            customerPhone: data.phone,
            customerAddress: `${data.address}, ${data.city}, ${data.state} - ${data.pincode}`,
            totalAmount: grandTotal,
            items: items,
            paymentMethod: 'razorpay'
          })
        })

        if (!response.ok) {
          throw new Error('Order creation failed')
        }

        setShowConfetti(true)
        toast.success('Payment authorized! Order placed successfully.')
        
        setTimeout(() => {
          clearCart()
          setShowConfetti(false)
          window.location.href = '/account'
        }, 3000)

      } catch (err) {
        toast.error('An error occurred submitting your order.')
        setPaymentStep('idle')
        setIsProcessing(false)
      }
    }, 2500)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 flex-grow pb-24">
      {showConfetti && <ReactConfetti numberOfPieces={150} style={{ zIndex: 100 }} />}

      <h1 className="font-display text-2xl sm:text-3xl font-bold text-text-dark text-center mb-8">Secure Checkout</h1>

      {items.length === 0 ? (
        <div className="text-center py-20 bg-ivory border border-rose/25 rounded-3xl p-8 max-w-md mx-auto space-y-4 shadow-sm">
          <ShoppingBag className="mx-auto text-rose/30" size={48} />
          <h2 className="font-display text-lg font-bold text-text-dark">Checkout empty</h2>
          <p className="text-xs text-text-muted">You do not have any floral arrangements in your cart to checkout.</p>
          <a
            href="/products"
            className="inline-block px-6 py-2.5 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-text-dark text-xs font-semibold transition-colors shadow-sm"
          >
            Browse Products
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Checkout forms */}
          <div className="lg:col-span-7 bg-ivory rounded-3xl border border-rose/25 p-6 sm:p-8 shadow-sm">
            <h2 className="font-display text-lg font-bold text-text-dark mb-6 flex items-center gap-1.5">
              <Lock className="text-dusty-pink" size={18} /> Shipping & Billing Details
            </h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-text-dark uppercase mb-1.5">Full Name</label>
                  <input
                    type="text"
                    {...register('name')}
                    placeholder="Daisy Rose"
                    className="w-full h-11 px-4 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink text-text-dark"
                  />
                  {errors.name && <p className="text-xs text-rose mt-1 font-semibold">{errors.name.message}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-bold text-text-dark uppercase mb-1.5">Email Address</label>
                  <input
                    type="email"
                    {...register('email')}
                    placeholder="daisy@example.com"
                    className="w-full h-11 px-4 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink text-text-dark"
                  />
                  {errors.email && <p className="text-xs text-rose mt-1 font-semibold">{errors.email.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold text-text-dark uppercase mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    {...register('phone')}
                    placeholder="9999999999"
                    className="w-full h-11 px-4 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink text-text-dark"
                  />
                  {errors.phone && <p className="text-xs text-rose mt-1 font-semibold">{errors.phone.message}</p>}
                </div>

                {/* Pincode */}
                <div>
                  <label className="block text-xs font-bold text-text-dark uppercase mb-1.5">Postal Pincode</label>
                  <input
                    type="text"
                    {...register('pincode')}
                    placeholder="400001"
                    className="w-full h-11 px-4 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink text-text-dark"
                  />
                  {errors.pincode && <p className="text-xs text-rose mt-1 font-semibold">{errors.pincode.message}</p>}
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="block text-xs font-bold text-text-dark uppercase mb-1.5">Delivery Address</label>
                <textarea
                  {...register('address')}
                  rows={3}
                  placeholder="Flat No, Wing, Building, Street Name..."
                  className="w-full px-4 py-3 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink text-text-dark resize-none"
                />
                {errors.address && <p className="text-xs text-rose mt-1 font-semibold">{errors.address.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* City */}
                <div>
                  <label className="block text-xs font-bold text-text-dark uppercase mb-1.5">City</label>
                  <input
                    type="text"
                    {...register('city')}
                    placeholder="Mumbai"
                    className="w-full h-11 px-4 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink text-text-dark"
                  />
                  {errors.city && <p className="text-xs text-rose mt-1 font-semibold">{errors.city.message}</p>}
                </div>

                {/* State */}
                <div>
                  <label className="block text-xs font-bold text-text-dark uppercase mb-1.5">State</label>
                  <input
                    type="text"
                    {...register('state')}
                    placeholder="Maharashtra"
                    className="w-full h-11 px-4 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink text-text-dark"
                  />
                  {errors.state && <p className="text-xs text-rose mt-1 font-semibold">{errors.state.message}</p>}
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className="w-full mt-6 h-12 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-50"
              >
                <CreditCard size={16} /> Pay via Razorpay (₹{grandTotal})
              </button>
            </form>
          </div>

          {/* Right: Summary */}
          <div className="lg:col-span-5 bg-blush/30 rounded-3xl border border-rose/25 p-6 shadow-sm space-y-5">
            <h3 className="font-display text-base font-bold text-text-dark pb-3 border-b border-rose/10 flex items-center gap-1.5">
              <ShoppingBag size={16} className="text-dusty-pink" /> Order Summary ({itemCount} items)
            </h3>

            {/* Item rows */}
            <div className="max-h-[220px] overflow-y-auto space-y-3.5 pr-2">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 justify-between items-center text-xs">
                  <div className="min-w-0 flex-grow">
                    <p className="font-bold text-text-dark truncate">{item.product.name}</p>
                    <p className="text-[10px] text-text-muted mt-0.5">Size: {item.size} | Color: {item.color} | Qty: {item.quantity}</p>
                  </div>
                  <span className="font-mono font-semibold text-text-dark">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <hr className="border-rose/10" />

            {/* Calculations block */}
            <div className="space-y-2 text-xs text-text-muted font-medium">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono">₹{total}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping & Handing</span>
                <span className="font-mono">{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
              </div>
            </div>

            <hr className="border-rose/10" />

            <div className="flex justify-between items-baseline">
              <span className="font-display text-sm font-bold text-text-dark">Grand Total</span>
              <span className="font-mono text-xl font-bold text-dusty-pink">₹{grandTotal}</span>
            </div>

            <div className="p-3.5 bg-ivory rounded-2xl border border-rose/20 text-[10px] text-text-muted leading-relaxed flex gap-2">
              <AlertCircle className="text-dusty-pink flex-shrink-0" size={14} />
              <span>
                <strong>Sandbox Mode:</strong> Clicking pay initiates a simulated payment verification. No actual funds are charged.
              </span>
            </div>
            
            <div className="flex justify-center items-center gap-2 text-[10px] text-text-light font-semibold">
              <ShieldCheck size={14} className="text-sage" /> SSL Encryption Protected
            </div>
          </div>

        </div>
      )}

      {/* Simulated Payment Overlay Modal */}
      {isProcessing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs">
          <div className="glass-panel max-w-sm w-full mx-4 rounded-3xl p-8 text-center space-y-6 shadow-2xl border border-rose/25">
            {paymentStep === 'authorizing' && (
              <>
                <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-rose/30 border-t-rose animate-spin" />
                <div className="space-y-1.5">
                  <h3 className="font-display text-base font-bold text-text-dark">Processing Payment</h3>
                  <p className="text-xs text-text-muted leading-relaxed">Connecting to Razorpay gateway securely. Do not close this tab.</p>
                </div>
              </>
            )}

            {paymentStep === 'success' && (
              <>
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-sage/20 text-sage border-2 border-sage scale-105 transition-all duration-300">
                  ✓
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-base font-bold text-text-dark">Payment Authorized!</h3>
                  <p className="text-xs text-text-muted leading-relaxed">Your order was recorded. Generating invoice...</p>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
