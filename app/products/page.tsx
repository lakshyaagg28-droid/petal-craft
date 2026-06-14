// app/products/page.tsx
import { sanityClient } from '@/lib/sanity/client'
import { ProductListingClient } from '@/components/products/ProductListingClient'
import { Footer } from '@/components/layout/Footer'

export const dynamic = 'force-dynamic'

interface PageProps {
  searchParams: Promise<{
    search?: string
    category?: string
    occasion?: string
  }>
}

export default async function ProductsPage({ searchParams }: PageProps) {
  const products = await sanityClient.getProducts()
  const categories = await sanityClient.getCategories()
  const params = await searchParams

  return (
    <div className="flex flex-col min-h-screen">
      <ProductListingClient 
        initialProducts={products} 
        categories={categories}
        searchParams={params}
      />
      <Footer />
    </div>
  )
}
