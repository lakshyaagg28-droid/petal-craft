// lib/store/cart.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
  id: string
  product: {
    id: string
    name: string
    slug: string
    description: string
    price: number
    salePrice?: number | null
    images: string[]
    colors: string[]
    sizes: { label: string; price: number; stock: number }[]
  }
  size: string
  color: string
  quantity: number
  price: number // price based on selected size
}

interface CartStore {
  items: CartItem[]
  isCartOpen: boolean
  setCartOpen: (open: boolean) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  addItem: (product: any, size: string, color: string, quantity?: number) => void
  removeItem: (id: string) => void
  updateQty: (id: string, quantity: number) => void
  clearCart: () => void
  total: number
  itemCount: number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isCartOpen: false,
      total: 0,
      itemCount: 0,

      setCartOpen: (open) => set({ isCartOpen: open }),

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      addItem: (product: any, size, color, quantity = 1) => {
        const items = [...get().items]
        // Determine the price based on size
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const sizeConfig = product.sizes?.find((s: any) => s.label === size)
        const itemPrice = sizeConfig ? (sizeConfig.salePrice || sizeConfig.price) : (product.salePrice || product.price)
        
        // Generate a unique ID for this item configuration
        const itemId = `${product.id}-${size}-${color}`
        const existingIndex = items.findIndex((item) => item.id === itemId)

        if (existingIndex > -1) {
          items[existingIndex].quantity += quantity
        } else {
          items.push({
            id: itemId,
            product: {
              ...product,
              images: Array.isArray(product.images) ? product.images : JSON.parse(product.images || '[]'),
              colors: Array.isArray(product.colors) ? product.colors : JSON.parse(product.colors || '[]'),
              sizes: Array.isArray(product.sizes) ? product.sizes : JSON.parse(product.sizes || '[]'),
            },
            size,
            color,
            quantity,
            price: itemPrice,
          })
        }

        // Calculate totals
        const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

        set({ items, total, itemCount, isCartOpen: true })
      },

      removeItem: (id) => {
        const items = get().items.filter((item) => item.id !== id)
        const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
        set({ items, total, itemCount })
      },

      updateQty: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id)
          return
        }
        const items = get().items.map((item) =>
          item.id === id ? { ...item, quantity } : item
        )
        const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
        const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
        set({ items, total, itemCount })
      },

      clearCart: () => {
        set({ items: [], total: 0, itemCount: 0 })
      },
    }),
    {
      name: 'petal-craft-cart',
      partialize: (state) => ({
        items: state.items,
        total: state.total,
        itemCount: state.itemCount,
      }), // persist only cart items and calculation totals, not the UI flags
    }
  )
)
