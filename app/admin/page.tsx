// app/admin/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { toast } from 'react-hot-toast'
import {
  ShieldAlert,
  BarChart3,
  Package,
  FileText,
  Settings,
  Plus,
  Trash2,
  CheckCircle,
  Clock,
  TrendingUp,
  ShoppingBag,
  DollarSign
} from 'lucide-react'
import { Footer } from '@/components/layout/Footer'

interface Product {
  id: string
  name: string
  price: number
  salePrice?: number | null
  description: string
  slug: string
  category?: { name: string }
}

interface Order {
  id: string
  customerName: string
  customerEmail: string
  totalAmount: number
  status: string
  paymentStatus: string
  createdAt: string
}

interface CustomOrder {
  id: string
  occasion: string
  clientName: string
  clientPhone: string
  budgetRange: string
  status: string
  preferredDelivery: string
}

export default function AdminPage() {
  const { data: session, status } = useSession()
  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders' | 'custom'>('dashboard')

  // Data State
  const [products, setProducts] = useState<Product[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [customOrders, setCustomOrders] = useState<CustomOrder[]>([])

  // Product Form State
  const [newProdName, setNewProdName] = useState('')
  const [newProdDesc, setNewProdDesc] = useState('')
  const [newProdPrice, setNewProdPrice] = useState('')
  const [newProdSalePrice, setNewProdSalePrice] = useState('')
  const [newProdCat, setNewProdCat] = useState('crochet-bouquets')
  const [newProdCustom, setNewProdCustom] = useState(true)

  const isAdmin = session?.user && (session.user as any).role === 'admin'

  // Fetch all admin data
  const loadData = () => {
    if (!isAdmin) return
    
    fetch('/api/products')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setProducts(data)
      })
      .catch(console.error)

    fetch('/api/orders')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setOrders(data)
      })
      .catch(console.error)

    fetch('/api/custom-orders')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setCustomOrders(data)
      })
      .catch(console.error)
  }

  useEffect(() => {
    loadData()
  }, [session])

  if (status === 'loading') {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-rose/30 border-t-rose" />
      </div>
    )
  }

  // Deny access if not admin
  if (!session || !isAdmin) {
    return (
      <div className="flex flex-col min-h-screen">
        <div className="flex-grow flex items-center justify-center px-4 py-16 bg-cream">
          <div className="max-w-md text-center bg-ivory rounded-3xl border border-rose/25 p-8 shadow-sm space-y-4">
            <ShieldAlert className="mx-auto text-rose" size={48} />
            <h2 className="font-display text-xl font-bold text-text-dark">Access Denied</h2>
            <p className="text-sm text-text-muted">
              You do not have administrative authorization to view this panel. Please log in with an administrator email credentials.
            </p>
            <a
              href="/account"
              className="inline-block px-6 py-2.5 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-white text-xs font-semibold transition-colors"
            >
              Sign In (Try admin@petalcraft.com)
            </a>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  // Handle Add Product
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newProdName || !newProdPrice || !newProdDesc) {
      toast.error('Please fill required fields.')
      return
    }

    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newProdName,
          price: newProdPrice,
          salePrice: newProdSalePrice || null,
          description: newProdDesc,
          categorySlug: newProdCat,
          isCustomizable: newProdCustom
        })
      })

      if (response.ok) {
        toast.success('Product created successfully!')
        setNewProdName('')
        setNewProdDesc('')
        setNewProdPrice('')
        setNewProdSalePrice('')
        loadData()
      } else {
        throw new Error('Save failed')
      }
    } catch (err) {
      toast.error('Error adding product.')
    }
  }

  // Handle Delete Product
  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' })
      if (res.ok) {
        toast.success('Product deleted')
        loadData()
      } else {
        throw new Error('Deletion failed')
      }
    } catch (err) {
      toast.error('Error deleting product')
    }
  }

  // Handle Order status patch
  const handleUpdateOrderStatus = async (id: string, currentStatus: string, action: string) => {
    let nextStatus = currentStatus
    if (action === 'ship') nextStatus = 'shipped'
    if (action === 'deliver') nextStatus = 'delivered'
    if (action === 'process') nextStatus = 'processing'

    try {
      const res = await fetch(`/api/orders/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: nextStatus,
          paymentStatus: nextStatus === 'delivered' ? 'paid' : undefined
        })
      })

      if (res.ok) {
        toast.success(`Order status updated to ${nextStatus}!`)
        loadData()
      } else {
        throw new Error('Update failed')
      }
    } catch (err) {
      toast.error('Error updating order')
    }
  }

  // Handle Custom request status patch
  const handleUpdateCustomStatus = async (id: string, statusText: string) => {
    try {
      const res = await fetch(`/api/custom-orders/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: statusText })
      })

      if (res.ok) {
        toast.success(`Request status updated to ${statusText}!`)
        loadData()
      } else {
        throw new Error('Update failed')
      }
    } catch (err) {
      toast.error('Error updating status')
    }
  }

  // Analytics helper metrics
  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0)
  const pendingCount = orders.filter(o => o.status === 'pending').length
  const customCount = customOrders.length

  return (
    <div className="flex flex-col min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 flex-grow">
        
        {/* Head banner */}
        <div className="mb-8 flex items-center justify-between border-b border-rose/10 pb-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-text-dark flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose animate-pulse" /> Admin Workspace
            </h1>
            <p className="text-xs text-text-muted mt-1">Manage orders, product catalog, and custom request wizards</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Navigation Sidebar */}
          <aside className="lg:col-span-3 glass-card rounded-3xl border border-rose/30 overflow-hidden">
            <nav className="divide-y divide-rose/10">
              {[
                { id: 'dashboard', label: 'Overview Metrics', icon: BarChart3 },
                { id: 'products', label: 'Inventory (CRUD)', icon: Package },
                { id: 'orders', label: 'Customer Orders', icon: ShoppingBag },
                { id: 'custom', label: 'Custom Requests', icon: FileText }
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

          {/* Core Panel Content */}
          <div className="lg:col-span-9 bg-white border border-rose/25 rounded-3xl p-6 sm:p-8 shadow-sm min-h-[450px]">
            
            {/* OVERVIEW DASHBOARD */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                <h3 className="font-display text-lg font-bold text-text-dark border-b border-rose/10 pb-3">Performance Overview</h3>

                {/* Status tiles grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="border border-rose/20 p-4 rounded-2xl bg-cream space-y-1">
                    <DollarSign size={20} className="text-dusty-pink" />
                    <span className="block text-[10px] text-text-light font-bold uppercase tracking-wider">Total Revenue</span>
                    <span className="block font-mono text-base font-bold text-text-dark">₹{totalRevenue}</span>
                  </div>
                  <div className="border border-rose/20 p-4 rounded-2xl bg-cream space-y-1">
                    <ShoppingBag size={20} className="text-dusty-pink" />
                    <span className="block text-[10px] text-text-light font-bold uppercase tracking-wider">Total Orders</span>
                    <span className="block font-mono text-base font-bold text-text-dark">{orders.length}</span>
                  </div>
                  <div className="border border-rose/20 p-4 rounded-2xl bg-cream space-y-1">
                    <Clock size={20} className="text-dusty-pink" />
                    <span className="block text-[10px] text-text-light font-bold uppercase tracking-wider">Pending Orders</span>
                    <span className="block font-mono text-base font-bold text-rose">{pendingCount}</span>
                  </div>
                  <div className="border border-rose/20 p-4 rounded-2xl bg-cream space-y-1">
                    <Package size={20} className="text-dusty-pink" />
                    <span className="block text-[10px] text-text-light font-bold uppercase tracking-wider">Unique Items</span>
                    <span className="block font-mono text-base font-bold text-text-dark">{products.length}</span>
                  </div>
                </div>

                {/* Secondary list */}
                <div className="border border-rose/20 rounded-2xl p-5 space-y-3 bg-blush/10">
                  <h4 className="font-display text-sm font-bold text-text-dark flex items-center gap-1.5">
                    <TrendingUp size={16} className="text-sage" /> Recent Platform Activity
                  </h4>
                  <ul className="text-xs text-text-muted space-y-2">
                    <li>• Total of <strong className="text-text-dark">{customCount} custom bouquets</strong> currently queued for creation.</li>
                    <li>• standard delivery charge is active for orders below ₹999.</li>
                    <li>• Client database has registered <strong className="text-text-dark">{orders.length} transactions</strong>.</li>
                  </ul>
                </div>
              </div>
            )}

            {/* INVENTORY MANAGER (CRUD) */}
            {activeTab === 'products' && (
              <div className="space-y-8">
                <h3 className="font-display text-lg font-bold text-text-dark border-b border-rose/10 pb-3">Products Inventory</h3>
                
                {/* Add new product Form */}
                <form onSubmit={handleAddProduct} className="border border-rose/25 p-5 rounded-2xl space-y-4">
                  <h4 className="font-display text-sm font-bold text-text-dark flex items-center gap-1">
                    <Plus size={16} /> Add New Catalog Product
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-text-dark uppercase mb-1">Product Name</label>
                      <input
                        type="text"
                        required
                        placeholder="E.g. Orchid Crochet Bouquet"
                        value={newProdName}
                        onChange={(e) => setNewProdName(e.target.value)}
                        className="w-full h-10 px-3 rounded-lg border border-rose/30 bg-white text-xs focus:outline-none focus:ring-1 focus:ring-rose text-text-dark"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-text-dark uppercase mb-1">Price (₹)</label>
                      <input
                        type="number"
                        required
                        placeholder="E.g. 899"
                        value={newProdPrice}
                        onChange={(e) => setNewProdPrice(e.target.value)}
                        className="w-full h-10 px-3 rounded-lg border border-rose/30 bg-white text-xs focus:outline-none focus:ring-1 focus:ring-rose text-text-dark"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-text-dark uppercase mb-1">Category Slug</label>
                      <select
                        value={newProdCat}
                        onChange={(e) => setNewProdCat(e.target.value)}
                        className="w-full h-10 px-3 rounded-lg border border-rose/30 bg-white text-xs focus:outline-none focus:ring-1 focus:ring-rose text-text-dark"
                      >
                        <option value="crochet-bouquets">Crochet Bouquets</option>
                        <option value="pipe-cleaner">Pipe Cleaner Flowers</option>
                        <option value="flower-pots">Flower Pots</option>
                        <option value="hampers">Gifts & Hampers</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-text-dark uppercase mb-1">Sale Price (Optional)</label>
                      <input
                        type="number"
                        placeholder="E.g. 799"
                        value={newProdSalePrice}
                        onChange={(e) => setNewProdSalePrice(e.target.value)}
                        className="w-full h-10 px-3 rounded-lg border border-rose/30 bg-white text-xs focus:outline-none focus:ring-1 focus:ring-rose text-text-dark"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-text-dark uppercase mb-1">Description</label>
                    <textarea
                      required
                      rows={2}
                      placeholder="Write descriptive details about the yarn gauges, wrapping wraps, etc."
                      value={newProdDesc}
                      onChange={(e) => setNewProdDesc(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-rose/30 bg-white text-xs focus:outline-none focus:ring-1 focus:ring-rose text-text-dark resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-white text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-sm"
                  >
                    Create Product
                  </button>
                </form>

                {/* Products Grid list */}
                <div className="space-y-3">
                  <h4 className="font-display text-sm font-bold text-text-dark">Current Inventory</h4>
                  <div className="divide-y divide-rose/10 border border-rose/20 rounded-2xl overflow-hidden bg-cream/40">
                    {products.map((p) => (
                      <div key={p.id} className="p-4 flex items-center justify-between gap-4 text-xs bg-white">
                        <div className="min-w-0">
                          <h5 className="font-bold text-text-dark truncate">{p.name}</h5>
                          <p className="text-[10px] text-text-light uppercase tracking-wider font-semibold mt-0.5">
                            {p.category?.name || 'Standard'} | Price: ₹{p.price} {p.salePrice && `(Sale: ₹${p.salePrice})`}
                          </p>
                        </div>
                        <button
                          onClick={() => handleDeleteProduct(p.id)}
                          className="text-text-light hover:text-rose p-2 transition-colors flex-shrink-0"
                          title="Delete product"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ORDERS MANAGER */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <h3 className="font-display text-lg font-bold text-text-dark border-b border-rose/10 pb-3">Manage Customer Orders</h3>
                
                {orders.length === 0 ? (
                  <p className="text-center py-10 text-xs text-text-muted font-semibold">No transactions available.</p>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="border border-rose/25 rounded-2xl p-5 bg-cream/20 space-y-3 text-xs">
                        <div className="flex justify-between items-center flex-wrap gap-2">
                          <div>
                            <span className="text-[10px] text-text-light uppercase tracking-wider block font-semibold">Order ID</span>
                            <span className="font-mono font-bold text-text-dark">{order.id}</span>
                          </div>
                          <div className="flex gap-2">
                            {order.status === 'pending' && (
                              <button
                                onClick={() => handleUpdateOrderStatus(order.id, order.status, 'process')}
                                className="px-3 py-1.5 rounded-lg bg-dusty-pink text-white font-bold text-[10px]"
                              >
                                Accept & Process
                              </button>
                            )}
                            {order.status === 'processing' && (
                              <button
                                onClick={() => handleUpdateOrderStatus(order.id, order.status, 'ship')}
                                className="px-3 py-1.5 rounded-lg bg-blue-500 text-white font-bold text-[10px]"
                              >
                                Mark as Shipped
                              </button>
                            )}
                            {order.status === 'shipped' && (
                              <button
                                onClick={() => handleUpdateOrderStatus(order.id, order.status, 'deliver')}
                                className="px-3 py-1.5 rounded-lg bg-sage text-text-dark font-bold text-[10px]"
                              >
                                Deliver Order
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2 border-t border-rose/10 text-text-muted">
                          <div>
                            <strong>Customer:</strong> {order.customerName}
                          </div>
                          <div>
                            <strong>Email:</strong> {order.customerEmail}
                          </div>
                          <div>
                            <strong>Amount:</strong> ₹{order.totalAmount}
                          </div>
                          <div>
                            <strong>Status:</strong> <span className="capitalize font-bold text-text-dark">{order.status}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* CUSTOM ORDERS MANAGER */}
            {activeTab === 'custom' && (
              <div className="space-y-6">
                <h3 className="font-display text-lg font-bold text-text-dark border-b border-rose/10 pb-3">Custom Requests</h3>
                
                {customOrders.length === 0 ? (
                  <p className="text-center py-10 text-xs text-text-muted font-semibold">No custom order requests available.</p>
                ) : (
                  <div className="space-y-4">
                    {customOrders.map((req) => (
                      <div key={req.id} className="border border-rose/25 rounded-2xl p-5 bg-cream/20 space-y-3 text-xs">
                        <div className="flex justify-between items-center flex-wrap gap-2">
                          <div>
                            <span className="text-[10px] text-text-light uppercase tracking-wider block font-semibold">Request ID</span>
                            <span className="font-mono font-bold text-text-dark">{req.id}</span>
                          </div>
                          <div className="flex gap-1.5">
                            {req.status === 'pending' && (
                              <button
                                onClick={() => handleUpdateCustomStatus(req.id, 'approved')}
                                className="px-2.5 py-1.5 rounded-lg bg-sage text-text-dark font-bold text-[10px]"
                              >
                                Approve
                              </button>
                            )}
                            {req.status === 'approved' && (
                              <button
                                onClick={() => handleUpdateCustomStatus(req.id, 'processing')}
                                className="px-2.5 py-1.5 rounded-lg bg-dusty-pink text-white font-bold text-[10px]"
                              >
                                Start Process
                              </button>
                            )}
                            {req.status === 'processing' && (
                              <button
                                onClick={() => handleUpdateCustomStatus(req.id, 'completed')}
                                className="px-2.5 py-1.5 rounded-lg bg-green-600 text-white font-bold text-[10px]"
                              >
                                Complete
                              </button>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2 border-t border-rose/10 text-text-muted">
                          <div>
                            <strong>Client:</strong> {req.clientName}
                          </div>
                          <div>
                            <strong>Phone:</strong> {req.clientPhone}
                          </div>
                          <div>
                            <strong>Budget:</strong> {req.budgetRange}
                          </div>
                          <div>
                            <strong>Status:</strong> <span className="capitalize font-bold text-text-dark">{req.status}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
