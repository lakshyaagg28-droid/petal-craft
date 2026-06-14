// components/layout/Footer.tsx
'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ChevronDown, ChevronUp, Send, Heart, ShieldCheck } from 'lucide-react'

const Instagram = ({ className, size = 24 }: { className?: string; size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
)

export function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null)

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section)
  }

  const sections = [
    {
      id: 'shop',
      title: 'Shop Collection',
      links: [
        { label: 'Crochet Bouquets', href: '/products?category=crochet-bouquets' },
        { label: 'Pipe Cleaner Flowers', href: '/products?category=pipe-cleaner' },
        { label: 'Flower Pots', href: '/products?category=flower-pots' },
        { label: 'Gifts & Hampers', href: '/products?category=hampers' },
      ],
    },
    {
      id: 'help',
      title: 'Customer Care',
      links: [
        { label: 'Track Order', href: '/account' },
        { label: 'Care Instructions', href: '/#faq' },
        { label: 'Shipping & Delivery', href: '/#faq' },
        { label: 'Refund Policy', href: '/#faq' },
      ],
    },
    {
      id: 'connect',
      title: 'Our Brand',
      links: [
        { label: 'Meet the Maker', href: '/#story' },
        { label: 'Custom Orders', href: '/#custom-order' },
        { label: 'Reviews & Feedback', href: '/#reviews' },
        { label: 'Contact Us', href: '/#whatsapp-contact' },
      ],
    },
  ]

  return (
    <footer className="w-full bg-blush/60 border-t border-rose/30 mt-auto pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Info Column */}
          <div className="space-y-4">
            <span className="font-accent text-3xl font-bold text-dusty-pink">Petal & Craft</span>
            <p className="text-sm text-text-muted leading-relaxed max-w-xs">
              Every petal is placed with purpose. We craft premium handmade crochet and pipe cleaner flowers that find their forever homes.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-text-muted hover:text-dusty-pink transition-colors p-1"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="text-text-muted hover:text-dusty-pink transition-colors p-1"
                aria-label="Pinterest"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.08 3.16 9.42 7.63 11.16-.1-.95-.19-2.4.04-3.43.21-.93 1.35-5.71 1.35-5.71s-.34-.69-.34-1.71c0-1.6 1-.78 1-2.73 0-1.85-1.33-3.36-3.28-3.36-2.24 0-3.55 1.68-3.55 3.41 0 .68.26 1.4.59 1.8.06.08.07.15.05.23-.06.26-.2.8-.23.91-.04.16-.14.2-.32.12-1.19-.55-1.93-2.29-1.93-3.69 0-3 2.18-5.77 6.3-5.77 3.31 0 5.88 2.36 5.88 5.51 0 3.29-2.07 5.93-4.95 5.93-.97 0-1.88-.5-2.19-1.1l-.6 2.27c-.22.84-.81 1.88-1.21 2.53C10.02 23.69 11 24 12 24c6.63 0 12-5.37 12-12S18.63 0 12 0z" />
                </svg>
              </a>
              <a
                href="https://wa.me"
                target="_blank"
                rel="noreferrer"
                className="text-text-muted hover:text-dusty-pink transition-colors p-1"
                aria-label="WhatsApp"
              >
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.403.002 9.803-4.394 9.806-9.802.001-2.617-1.02-5.077-2.877-6.936C16.244 1.989 13.78 1.94 11.97 1.94c-5.41 0-9.813 4.403-9.816 9.813-.002 1.52.41 3.01 1.194 4.336L2.345 21.68l5.88-1.526z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Collapsible / Grid Links */}
          {sections.map((section) => (
            <div key={section.id} className="border-b border-rose/20 md:border-b-0 py-2 md:py-0">
              {/* Mobile Header */}
              <button
                onClick={() => toggleSection(section.id)}
                className="flex w-full items-center justify-between py-2 text-left md:hidden focus:outline-none"
              >
                <span className="text-sm font-semibold text-text-dark">{section.title}</span>
                {openSection === section.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {/* Desktop Header */}
              <h3 className="hidden md:block text-sm font-semibold text-text-dark tracking-wide uppercase mb-4">
                {section.title}
              </h3>

              {/* Links List */}
              <ul
                className={`space-y-2.5 mt-2 md:mt-0 ${
                  openSection === section.id ? 'block pb-4' : 'hidden md:block'
                }`}
              >
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-muted hover:text-dusty-pink transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Payment and Badges row */}
        <div className="mt-12 pt-8 border-t border-rose/20 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-4 text-text-light text-xs">
            <span className="flex items-center gap-1 font-medium text-text-muted">
              <ShieldCheck size={16} className="text-sage" /> Secure Checkout by Razorpay
            </span>
            <div className="flex gap-2">
              {['UPI', 'Cards', 'Net Banking', 'COD'].map((badge) => (
                <span
                  key={badge}
                  className="px-2 py-0.5 rounded border border-rose/30 bg-ivory font-mono text-[10px]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
          
          <div className="text-xs text-text-light text-center md:text-right">
            <p className="flex items-center justify-center md:justify-end gap-1">
              Made with <Heart size={12} className="text-rose fill-rose" /> in India. © {new Date().getFullYear()} Petal & Craft.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
