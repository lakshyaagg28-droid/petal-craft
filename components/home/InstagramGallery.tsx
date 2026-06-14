// components/home/InstagramGallery.tsx
'use client'

import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { Drawer } from 'vaul'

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

export function InstagramGallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  const instaPosts = [
    'https://images.unsplash.com/photo-1596436889106-be35e843f974?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520763185298-1b434c919102?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1487070183336-b86092305146?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=600&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=600&auto=format&fit=crop',
  ]

  return (
    <section className="bg-cream py-16" id="instagram">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <Instagram className="text-dusty-pink mb-2" size={32} />
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-dark">Instagram Aesthetic</h2>
          <p className="text-xs text-text-muted mt-1">Tag @petal_and_craft to get featured</p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-3 md:grid-cols-4 gap-2.5">
          {instaPosts.map((post, idx) => (
            <Drawer.Root key={idx} onOpenChange={(open) => !open && setSelectedImage(null)}>
              <Drawer.Trigger asChild>
                <button
                  onClick={() => setSelectedImage(post)}
                  className="aspect-square relative overflow-hidden group rounded-2xl shadow-sm border border-rose/10"
                >
                  <div className="absolute inset-0 bg-text-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                    <Instagram size={20} className="text-white" />
                  </div>
                  <img
                    src={post}
                    alt={`Instagram gallery post ${idx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              </Drawer.Trigger>

              <Drawer.Portal>
                <Drawer.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs" />
                <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50 mt-24 flex h-[70vh] flex-col rounded-t-[2.5rem] bg-cream border-t border-rose/30 outline-none">
                  <div className="flex-1 rounded-t-[2.5rem] p-6 flex flex-col items-center">
                    {/* Drag indicator handle */}
                    <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-text-light/50" />
                    
                    <div className="w-full flex-grow flex items-center justify-center overflow-hidden rounded-2xl bg-black/5 relative max-w-sm">
                      <img
                        src={selectedImage || ''}
                        alt="Instagram preview"
                        className="max-h-full max-w-full object-contain rounded-2xl"
                      />
                    </div>

                    <div className="mt-6 w-full max-w-sm flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Instagram size={20} className="text-dusty-pink" />
                        <span className="text-sm font-semibold text-text-dark">@petal_and_craft</span>
                      </div>
                      <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noreferrer"
                        className="px-5 py-2 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-white font-semibold text-xs flex items-center gap-1.5 shadow-sm"
                      >
                        View Profile <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </Drawer.Content>
              </Drawer.Portal>
            </Drawer.Root>
          ))}
        </div>
      </div>
    </section>
  )
}
