// app/products/[slug]/page.tsx
import { sanityClient } from '@/lib/sanity/client'
import { ProductDetailsClient } from '@/components/products/ProductDetailsClient'
import { Footer } from '@/components/layout/Footer'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

interface PageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params
  const product = await sanityClient.getProductBySlug(resolvedParams.slug)
  if (!product) return {}

  return {
    title: `${product.name} | Petal & Craft`,
    description: product.seoDescription || product.description.slice(0, 160),
    openGraph: {
      images: [product.images[0]],
      title: `${product.name} | Petal & Craft`,
      description: product.description.slice(0, 160),
    },
  }
}

export default async function ProductPage({ params }: PageProps) {
  const resolvedParams = await params
  const product = await sanityClient.getProductBySlug(resolvedParams.slug)
  if (!product) {
    notFound()
  }

  const allProducts = await sanityClient.getProducts()
  const relatedProducts = allProducts
    .filter(p => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 4)

  return (
    <div className="flex flex-col min-h-screen">
      <ProductDetailsClient product={product} relatedProducts={relatedProducts} />
      <Footer />
    </div>
  )
}
