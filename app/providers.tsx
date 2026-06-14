// app/providers.tsx
'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { SessionProvider } from 'next-auth/react'
import { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import { LenisProvider } from './providers/LenisProvider'
import { CartDrawer } from '@/components/cart/CartDrawer'

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        staleTime: 1000 * 60 * 5, // 5 minutes
      },
    },
  }))

  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        <LenisProvider>
          {children}
          <CartDrawer />
          <Toaster 
            position="bottom-center"
            toastOptions={{
              style: {
                background: '#FEFDF9',
                color: '#2D1B1B',
                border: '1px solid #F2C4CE',
                borderRadius: '12px',
                fontFamily: 'var(--font-dm-sans)',
                boxShadow: '0 8px 32px 0 rgba(232, 165, 181, 0.15)',
              },
            }}
          />
        </LenisProvider>
      </QueryClientProvider>
    </SessionProvider>
  )
}
