// components/common/WhatsAppFAB.tsx
'use client'

import { useState, useEffect } from 'react'
import { MessageCircle } from 'lucide-react'
import { usePathname } from 'next/navigation'

export function WhatsAppFAB() {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  // Don't show on admin page
  if (pathname?.startsWith('/admin')) return null

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+919999999999'
  
  // Custom message based on page
  let text = "Hi! I found your store Petal & Craft and I'm interested in ordering. Can you help me?"
  if (pathname?.startsWith('/products/')) {
    const slug = pathname.split('/').pop() || ''
    const productName = slug
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
    text = `Hi! I'm interested in your product "${productName}" (${window.location.origin}${pathname}). Can you help me?`
  }

  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^\d+]/g, '')}?text=${encodeURIComponent(text)}`

  return (
    <div
      className="fixed z-30 flex items-center transition-all duration-300"
      style={{
        bottom: 'calc(env(safe-area-inset-bottom) + 80px)', // above mobile navigation bar
        right: '16px',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Desktop tooltip label */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`hidden md:flex items-center bg-ivory text-xs font-semibold text-text-dark border border-rose/30 px-3 py-1.5 rounded-full mr-2 shadow-sm transition-all duration-300 transform origin-right ${
          hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'
        }`}
      >
        Chat with us!
      </a>

      {/* Pulsing FAB */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg animate-pulse-ring focus:outline-none focus:ring-2 focus:ring-[#128C7E] focus:ring-offset-2 md:h-14 md:w-14"
        style={{
          bottom: '32px', // overridden dynamically by styling block
          right: '32px',
        }}
        aria-label="Chat with us on WhatsApp"
      >
        <MessageCircle className="h-6 w-6 md:h-7 md:w-7 fill-white stroke-[#25D366]" />
      </a>
    </div>
  )
}
