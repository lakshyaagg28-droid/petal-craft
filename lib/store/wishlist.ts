// lib/store/wishlist.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface WishlistStore {
  items: string[] // product slugs
  toggleItem: (slug: string) => void
  hasItem: (slug: string) => boolean
}

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      toggleItem: (slug) => {
        const items = [...get().items]
        const idx = items.indexOf(slug)
        if (idx > -1) {
          items.splice(idx, 1)
        } else {
          items.push(slug)
        }
        set({ items })
      },
      hasItem: (slug) => get().items.includes(slug)
    }),
    {
      name: 'petal-craft-wishlist',
    }
  )
)
