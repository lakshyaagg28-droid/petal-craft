// app/api/products/route.ts
import { NextResponse } from 'next/server'
import { sanityClient } from '@/lib/sanity/client'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const products = await sanityClient.getProducts()
    return NextResponse.json(products)
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Error occurred' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    
    // Find or create category
    const catSlug = data.categorySlug || 'crochet-bouquets'
    let category = await prisma.category.findUnique({
      where: { slug: catSlug },
    })

    if (!category) {
      category = await prisma.category.create({
        data: {
          name: catSlug.split('-').map((w: string) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
          slug: catSlug,
        },
      })
    }

    const createdProduct = await prisma.product.create({
      data: {
        name: data.name,
        slug: data.slug || data.name.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-'),
        description: data.description,
        price: parseFloat(data.price),
        salePrice: data.salePrice ? parseFloat(data.salePrice) : null,
        images: JSON.stringify(data.images || [
          'https://images.unsplash.com/photo-1596436889106-be35e843f974?q=80&w=600&auto=format&fit=crop'
        ]),
        colors: JSON.stringify(data.colors || ['Mixed']),
        sizes: JSON.stringify(data.sizes || [{ label: 'Standard', price: parseFloat(data.price), stock: 10 }]),
        isFeatured: !!data.isFeatured,
        isCustomizable: !!data.isCustomizable,
        isBestSeller: !!data.isBestSeller,
        isNewArrival: !!data.isNewArrival,
        rating: 5.0,
        reviewCount: 0,
        categoryId: category.id,
      },
    })

    return NextResponse.json({ success: true, product: createdProduct })
  } catch (err: any) {
    console.error('API Error creating product:', err)
    return NextResponse.json({ error: err.message || 'Error occurred' }, { status: 500 })
  }
}
