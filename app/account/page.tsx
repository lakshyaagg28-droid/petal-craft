// app/account/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { useSession, signIn, signOut } from 'next-auth/react'
import { useWishlistStore } from '@/lib/store/wishlist'
import { useCartStore } from '@/lib/store/cart'
import { toast } from 'react-hot-toast'
import { ShoppingBag, Heart, User, MapPin, Sparkles, LogOut, ArrowRight, Star, Clock } from 'lucide-react'
import { Footer } from '@/components/layout/Footer'

interface OrderItem {
  id: string
  quantity: number
  price: number
  size?: string | null
  color?: string | null
  product: {
    name: string
    images: string // JSON string
    slug: string
  }
}

interface Order {
  id: string
  customerName: string
  totalAmount: number
  status: string
  createdAt: string
  orderItems: OrderItem[]
}

interface CustomOrder {
  id: string
  occasion: string
  recipientName: string
  budgetRange: string
  preferredDelivery: string
  status: string
  createdAt: string
}

export default function AccountPage() {
  const { data: session, status } = useSession()
  const { items: wishlistSlugs, toggleItem } = useWishlistStore()
  const { addItem } = useCartStore()

  // Tabs State
  const [activeTab, setActiveTab] = useState<'orders' | 'custom' | 'wishlist' | 'addresses' | 'profile'>('orders')
  
  // Login State
  const [loginEmail, setLoginEmail] = useState('')
  const [loginName, setLoginName] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // DB Fetched State
  const [orders, setOrders] = useState<Order[]>([])
  const [customOrders, setCustomOrders] = useState<CustomOrder[]>([])
  const [productsList, setProductsList] = useState<any[]>([])

  // Fetch orders & custom orders
  useEffect(() => {
    if (session?.user) {
      fetch('/api/orders')
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            // filter for this user if email matches
            const userOrders = data.filter(
              (o: any) => o.customerEmail === session.user?.email
            )
            setOrders(userOrders)
          }
        })
        .catch(console.error)

      fetch('/api/custom-orders')
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            const userCustom = data.filter(
              (o: any) => o.clientEmail === session.user?.email || o.clientName === session.user?.name
            )
            setCustomOrders(userCustom)
          }
        })
        .catch(console.error)
    }

    // load products for wishlist rendering
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setProductsList(data)
      })
      .catch(console.error)
  }, [session])

  // Sync tab query parameter if present
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const tab = params.get('tab')
      if (tab === 'wishlist') setActiveTab('wishlist')
    }
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!loginEmail) return
    setIsLoading(true)

    try {
      const res = await signIn('credentials', {
        email: loginEmail,
        name: loginName,
        redirect: false
      })

      if (res?.error) {
        toast.error(res.error)
      } else {
        toast.success('Successfully logged in!')
      }
    } catch (err) {
      toast.error('An error occurred during login.')
    } finally {
      setIsLoading(false)
    }
  }

  // Load wishlist details
  const wishlistProducts = productsList.filter((p) => wishlistSlugs.includes(p.slug))

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-rose/30 border-t-rose" />
      </div>
    )
  }

  // LOGIN PAGE VIEW (If not logged in)
  if (!session) {
    return (
      <div className="flex flex-col min-h-screen">
        <div className="flex-grow flex items-center justify-center px-4 py-16 bg-gradient-to-b from-blush/20 to-cream">
          <div className="w-full max-w-md glass-card rounded-[2.5rem] p-8 border border-white/60 shadow-2xl">
            <div className="text-center mb-6">
              <span className="font-accent text-2xl text-dusty-pink">Join Petal Club</span>
              <h2 className="font-display text-2xl font-bold text-text-dark mt-2">Sign in to your account</h2>
              <p className="text-xs text-text-muted mt-1">Access orders, custom requests, and saved wishlists</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-text-dark uppercase mb-1.5">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="user@example.com (or admin@petalcraft.com)"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink text-text-dark"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-text-dark uppercase mb-1.5">Full Name (Optional)</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={loginName}
                  onChange={(e) => setLoginName(e.target.value)}
                  className="w-full h-11 px-4 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink text-text-dark"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-text-dark font-semibold text-sm transition-colors flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-50"
              >
                {isLoading ? 'Verifying...' : 'Sign In'} <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  // LOGGED IN DASHBOARD VIEW
  return (
    <div className="flex flex-col min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 flex-grow">
        
        {/* Welcome Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-blush/30 p-6 sm:p-8 rounded-[2.5rem] border border-rose/25 shadow-sm mb-8">
          <div>
            <span className="font-accent text-xl text-dusty-pink">Hello, flower enthusiast</span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-text-dark mt-1">
              Welcome back, {session.user?.name || 'Friend'}!
            </h1>
            <p className="text-xs text-text-muted mt-0.5">Manage your orders and track personalized floral crafts</p>
          </div>
          
          <button
            onClick={() => signOut()}
            className="self-start md:self-center px-5 py-2.5 rounded-full border border-rose/30 text-text-dark hover:bg-rose/20 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Menu Sidebar */}
          <aside className="lg:col-span-3 glass-card rounded-3xl border border-rose/30 overflow-hidden">
            <nav className="divide-y divide-rose/10">
              {[
                { id: 'orders', label: 'My Orders', icon: ShoppingBag },
                { id: 'custom', label: 'Custom Requests', icon: Sparkles },
                { id: 'wishlist', label: 'My Wishlist', icon: Heart },
                { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
                { id: 'profile', label: 'Profile Details', icon: User }
              ].map((tab) => {
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`w-full flex items-center gap-3 px-5 py-4 text-sm font-semibold transition-colors text-left ${
                      isActive
                        ? 'bg-rose/20 text-text-dark'
                        : 'text-text-muted hover:bg-blush/50 hover:text-text-dark'
                    }`}
                  >
                    <tab.icon size={16} className={isActive ? 'text-dusty-pink' : 'text-text-light'} />
                    {tab.label}
                  </button>
                )
              })}
            </nav>
          </aside>

          {/* Right tab contents */}
          <div className="lg:col-span-9 bg-white border border-rose/25 rounded-3xl p-6 sm:p-8 shadow-sm min-h-[400px]">
            
            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <h3 className="font-display text-lg font-bold text-text-dark border-b border-rose/10 pb-3">My Orders</h3>
                
                {orders.length === 0 ? (
                  <div className="text-center py-12 space-y-3">
                    <ShoppingBag className="mx-auto text-rose/25" size={40} />
                    <p className="text-sm font-bold text-text-muted">No orders placed yet</p>
                    <p className="text-xs text-text-light">Start exploring our premium handmade collections to purchase your first bouquet.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="border border-rose/20 rounded-2xl p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-text-muted border-b border-rose/10 pb-3">
                          <div>
                            <span className="text-[10px] text-text-light uppercase tracking-wider block">Order ID</span>
                            <span className="font-mono text-text-dark">{order.id}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-text-light uppercase tracking-wider block">Placed On</span>
                            <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-text-light uppercase tracking-wider block">Status</span>
                            <span className={`px-2 py-0.5 rounded-full capitalize text-[10px] font-bold ${
                              order.status === 'delivered' ? 'bg-sage/20 text-sage' : 'bg-rose/25 text-text-dark animate-pulse'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                          <div>
                            <span className="text-[10px] text-text-light uppercase tracking-wider block">Total Amount</span>
                            <span className="font-mono text-dusty-pink">₹{order.totalAmount}</span>
                          </div>
                        </div>

                        {/* Order Items */}
                        <div className="space-y-3">
                          {order.orderItems.map((item) => {
                            const images = Array.isArray(item.product.images) ? item.product.images : JSON.parse(item.product.images || '[]')
                            return (
                              <div key={item.id} className="flex gap-4 items-center">
                                <img
                                  src={images[0]}
                                  alt={item.product.name}
                                  className="w-12 h-15 rounded-lg object-cover flex-shrink-0"
                                />
                                <div className="flex-grow min-w-0">
                                  <h4 className="font-display text-sm font-bold text-text-dark truncate">{item.product.name}</h4>
                                  <p className="text-[10px] text-text-light font-semibold mt-0.5">
                                    Size: {item.size} | Color: {item.color} | Qty: {item.quantity}
                                  </p>
                                </div>
                                <span className="font-mono text-xs font-semibold text-text-dark">₹{item.price * item.quantity}</span>
                              </div>
                            )
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* CUSTOM REQUESTS TAB */}
            {activeTab === 'custom' && (
              <div className="space-y-6">
                <h3 className="font-display text-lg font-bold text-text-dark border-b border-rose/10 pb-3">Custom Bouquet Status</h3>
                
                {customOrders.length === 0 ? (
                  <div className="text-center py-12 space-y-3">
                    <Sparkles className="mx-auto text-rose/25" size={40} />
                    <p className="text-sm font-bold text-text-muted">No custom requests submitted</p>
                    <p className="text-xs text-text-light">Need a custom flower layout? Submit details via the Custom Order form.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {customOrders.map((req) => (
                      <div key={req.id} className="border border-rose/20 rounded-2xl p-5 space-y-3">
                        <div className="flex justify-between items-center flex-wrap gap-2 text-xs">
                          <div>
                            <span className="text-[10px] text-text-light uppercase tracking-wider block font-semibold">Request ID</span>
                            <span className="font-mono font-bold text-text-dark">{req.id}</span>
                          </div>
                          <div>
                            <span className={`px-2 py-0.5 rounded-full capitalize text-[10px] font-bold ${
                              req.status === 'completed' ? 'bg-sage/20 text-sage' : 'bg-rose/20 text-text-dark'
                            }`}>
                              {req.status}
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-2 border-t border-rose/10 text-xs">
                          <div>
                            <strong className="text-text-muted">Occasion:</strong> {req.occasion}
                          </div>
                          <div>
                            <strong className="text-text-muted">Recipient:</strong> {req.recipientName}
                          </div>
                          <div>
                            <strong className="text-text-muted">Budget:</strong> {req.budgetRange}
                          </div>
                          <div>
                            <strong className="text-text-muted">Delivery date:</strong> {new Date(req.preferredDelivery).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* WISHLIST TAB */}
            {activeTab === 'wishlist' && (
              <div className="space-y-6">
                <h3 className="font-display text-lg font-bold text-text-dark border-b border-rose/10 pb-3">My Wishlist</h3>
                
                {wishlistProducts.length === 0 ? (
                  <div className="text-center py-12 space-y-3">
                    <Heart className="mx-auto text-rose/25" size={40} />
                    <p className="text-sm font-bold text-text-muted">Wishlist is empty</p>
                    <p className="text-xs text-text-light">Tap the heart button on product catalogs to add designs here.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {wishlistProducts.map((prod) => {
                      const images = Array.isArray(prod.images) ? prod.images : JSON.parse(prod.images || '[]')
                      return (
                        <div key={prod.id} className="flex gap-4 p-3 bg-blush/20 rounded-2xl border border-rose/20">
                          <img
                            src={images[0]}
                            alt={prod.name}
                            className="w-16 h-20 rounded-xl object-cover flex-shrink-0"
                          />
                          <div className="flex-grow min-w-0 flex flex-col justify-between py-0.5">
                            <div>
                              <h4 className="font-display text-sm font-bold text-text-dark truncate">{prod.name}</h4>
                              <p className="font-mono text-xs font-semibold text-dusty-pink mt-1">₹{prod.salePrice || prod.price}</p>
                            </div>
                            <div className="flex gap-2">
                              <button
                                onClick={() => {
                                  addItem(prod, 'Standard', 'Mixed', 1)
                                  toast.success('Moved item to bag!')
                                }}
                                className="px-3 py-1 bg-dusty-pink text-white rounded-lg text-[10px] font-bold hover:bg-rose"
                              >
                                Move to Cart
                              </button>
                              <button
                                onClick={() => toggleItem(prod.slug)}
                                className="px-3 py-1 bg-white text-text-muted rounded-lg text-[10px] font-bold border border-rose/20 hover:text-rose"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )}

            {/* ADDRESSES TAB */}
            {activeTab === 'addresses' && (
              <div className="space-y-6">
                <h3 className="font-display text-lg font-bold text-text-dark border-b border-rose/10 pb-3">Saved Addresses</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="border border-rose/25 p-5 rounded-2xl bg-blush/10 relative space-y-2">
                    <span className="absolute top-4 right-4 text-[10px] font-bold bg-rose/40 text-text-dark px-2 py-0.5 rounded uppercase">Primary</span>
                    <h4 className="font-bold text-sm text-text-dark">{session.user?.name || 'Guest User'}</h4>
                    <p className="text-xs text-text-muted leading-relaxed">
                      102 Orchid Gardens, Wing A, <br />
                      Ghatkopar East, Mumbai, Maharashtra - 400077
                    </p>
                    <p className="text-xs font-semibold text-text-dark">Phone: +91 99999 99999</p>
                  </div>
                </div>
              </div>
            )}

            {/* PROFILE TAB */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h3 className="font-display text-lg font-bold text-text-dark border-b border-rose/10 pb-3">Profile Details</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                  <div>
                    <label className="block text-xs font-bold text-text-light uppercase mb-1">Full Name</label>
                    <p className="font-semibold text-text-dark py-2 border-b border-rose/10">{session.user?.name || 'Not Provided'}</p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-text-light uppercase mb-1">Email Address</label>
                    <p className="font-semibold text-text-dark py-2 border-b border-rose/10">{session.user?.email}</p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-text-light uppercase mb-1">WhatsApp Notification</label>
                    <p className="font-semibold text-text-dark py-2 border-b border-rose/10">Active (+91 99999 99999)</p>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-text-light uppercase mb-1">Special Offers Eligibility</label>
                    <p className="font-semibold text-text-dark py-2 border-b border-rose/10">10% Birthday Discount Unlocked</p>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
