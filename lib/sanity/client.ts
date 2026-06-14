// lib/sanity/client.ts
import { prisma } from '../db'

// Interfaces to mirror what components expect
export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  salePrice?: number | null
  images: string[]
  colors: string[]
  sizes: { label: string; price: number; stock: number; salePrice?: number | null }[]
  isFeatured: boolean
  isCustomizable: boolean
  isBestSeller: boolean
  isNewArrival: boolean
  rating: number
  reviewCount: number
  occasion?: string[]
  seoTitle?: string | null
  seoDescription?: string | null
  categoryId: string
  category?: {
    id: string
    name: string
    slug: string
  }
}

// Seed data
const seedCategories = [
  { name: 'Crochet Bouquets', slug: 'crochet-bouquets' },
  { name: 'Pipe Cleaner Flowers', slug: 'pipe-cleaner' },
  { name: 'Flower Pots', slug: 'flower-pots' },
  { name: 'Gifts & Hampers', slug: 'hampers' }
]

const seedProducts = [
  {
    name: 'Eternal Rose Crochet Bouquet',
    slug: 'eternal-rose-crochet-bouquet',
    description: 'A luxurious, 100% handmade crochet bouquet featuring premium yarn red roses, baby breath highlights, and deep green foliage. Carefully wrapped in vintage style wrapping sheets and tied with a matching silk ribbon. Perfect for expressing long-lasting love.',
    price: 1299,
    salePrice: 999,
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1596436889106-be35e843f974?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1561181286-d3fee7d55364?q=80&w=600&auto=format&fit=crop'
    ]),
    colors: JSON.stringify(['Classic Red', 'Blush Pink', 'Ivory White', 'Lavender Purple']),
    sizes: JSON.stringify([
      { label: 'Small (5 Roses)', price: 799, stock: 15 },
      { label: 'Medium (9 Roses)', price: 999, stock: 20 },
      { label: 'Large (15 Roses)', price: 1499, stock: 10 }
    ]),
    isFeatured: true,
    isCustomizable: true,
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.9,
    reviewCount: 24,
    seoTitle: 'Eternal Rose Crochet Bouquet | Petal & Craft',
    seoDescription: 'Gift a flower that lasts forever. Handmade crochet rose bouquet for birthdays, anniversaries, and special moments. Standard delivery across India.',
    categorySlug: 'crochet-bouquets'
  },
  {
    name: 'Dreamy Lavender Pipe Cleaner Bouquet',
    slug: 'dreamy-lavender-pipe-cleaner-bouquet',
    description: 'Delicately crafted using premium fuzzy pipe cleaners, this bouquet captures the ethereal aesthetic of lavender stems and white daisies. Emits a soft, fairy-like charm, making it a beautiful desk decor item.',
    price: 799,
    salePrice: 699,
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1487070183336-b86092305146?q=80&w=600&auto=format&fit=crop'
    ]),
    colors: JSON.stringify(['Dreamy Lavender', 'Pastel Pink', 'Sky Blue']),
    sizes: JSON.stringify([
      { label: 'Standard', price: 699, stock: 35 }
    ]),
    isFeatured: true,
    isCustomizable: false,
    isBestSeller: false,
    isNewArrival: true,
    rating: 4.7,
    reviewCount: 12,
    seoTitle: 'Fairy Lavender Pipe Cleaner Bouquet | Petal & Craft',
    seoDescription: 'Handcrafted lavender pipe cleaner bouquet. Whimsical soft aesthetics, ideal for gifting girls, besties, and daughters.',
    categorySlug: 'pipe-cleaner'
  },
  {
    name: 'Blooming Tulip Crochet Pot',
    slug: 'blooming-tulip-crochet-pot',
    description: 'A charming, self-standing crochet tulip in a tiny clay-colored pot. Features a flexible stem that can be posed in different directions. Perfect addition to workspaces, study tables, or bookshelves.',
    price: 499,
    salePrice: 399,
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1520763185298-1b434c919102?q=80&w=600&auto=format&fit=crop'
    ]),
    colors: JSON.stringify(['Sunny Yellow', 'Coral Orange', 'Blush Pink']),
    sizes: JSON.stringify([
      { label: 'Single Pot', price: 399, stock: 50 },
      { label: 'Duo Pot Set', price: 699, stock: 25 }
    ]),
    isFeatured: true,
    isCustomizable: true,
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.8,
    reviewCount: 42,
    seoTitle: 'Blooming Tulip Crochet Desk Pot | Petal & Craft',
    seoDescription: 'Add a touch of handmade warmth to your office desk. Cute crochet tulip pots, customizable color, shipped next-day.',
    categorySlug: 'flower-pots'
  },
  {
    name: 'Feminine Pink Sunflower Crochet Bouquet',
    slug: 'pink-sunflower-crochet-bouquet',
    description: 'Who says sunflowers must be yellow? Our signature Blush Sunflower bouquet re-imagines the iconic blossom in elegant shades of dusty pink and cream, creating a sophisticated feminine arrangement.',
    price: 1599,
    salePrice: 1399,
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?q=80&w=600&auto=format&fit=crop'
    ]),
    colors: JSON.stringify(['Blush Pink', 'Dusty Rose', 'Cream White']),
    sizes: JSON.stringify([
      { label: 'Medium (3 Sunflowers)', price: 1399, stock: 8 },
      { label: 'Large (5 Sunflowers)', price: 1899, stock: 5 }
    ]),
    isFeatured: false,
    isCustomizable: true,
    isBestSeller: true,
    isNewArrival: true,
    rating: 5.0,
    reviewCount: 16,
    seoTitle: 'Pink Crochet Sunflower Bouquet | Petal & Craft',
    seoDescription: 'An exclusive design featuring crochet sunflowers in pastel pink colorways. Premium floral gifting brand in India.',
    categorySlug: 'crochet-bouquets'
  },
  {
    name: 'Eternal Love Premium Rose Gift Basket',
    slug: 'eternal-love-premium-rose-gift-basket',
    description: 'The ultimate luxury gift hamper. Combining a handmade crochet rose bouquet, an artisan clay flower pot, a personalized wax-sealed greeting card, and premium chocolate truffles, all arranged in a vintage wicker basket.',
    price: 2999,
    salePrice: 2499,
    images: JSON.stringify([
      'https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=600&auto=format&fit=crop'
    ]),
    colors: JSON.stringify(['Red Rose Theme', 'Pink & Daisy Theme']),
    sizes: JSON.stringify([
      { label: 'Standard Basket', price: 2499, stock: 12 }
    ]),
    isFeatured: true,
    isCustomizable: true,
    isBestSeller: false,
    isNewArrival: false,
    rating: 4.9,
    reviewCount: 8,
    seoTitle: 'Premium Handmade Flower Gift Basket Hamper | Petal & Craft',
    seoDescription: 'Celebrate anniversaries or milestones with our premium wicker hamper filled with handmade flowers, cards, and treats.',
    categorySlug: 'hampers'
  }
]

const seedReviews = [
  {
    rating: 5,
    title: 'Simply beautiful!',
    comment: 'The quality of the crochet is absolutely stunning. Every detail is perfect, and my sister loved her birthday gift. The packaging felt so premium!',
    userName: 'Aanya Sharma',
    userCity: 'Mumbai',
    isApproved: true
  },
  {
    rating: 5,
    title: 'Exceeded expectations',
    comment: 'I ordered the custom lavender bouquet. They kept me updated on WhatsApp and the product looks even better in person than the pictures!',
    userName: 'Rohan Mehta',
    userCity: 'Bangalore',
    isApproved: true
  },
  {
    rating: 4,
    title: 'Lovely work, slightly delayed delivery',
    comment: 'The tulip pots are incredibly cute. The delivery took 5 days instead of 3, but the seller was very polite and checked in on WhatsApp.',
    userName: 'Sneha Roy',
    userCity: 'New Delhi',
    isApproved: true
  }
]

export async function ensureSeeded() {
  const categoryCount = await prisma.category.count()
  if (categoryCount === 0) {
    // Seed categories
    for (const cat of seedCategories) {
      await prisma.category.create({ data: cat })
    }
  }

  const productCount = await prisma.product.count()
  if (productCount === 0) {
    // Seed products
    for (const prod of seedProducts) {
      const category = await prisma.category.findUnique({
        where: { slug: prod.categorySlug }
      })

      if (category) {
        const createdProduct = await prisma.product.create({
          data: {
            name: prod.name,
            slug: prod.slug,
            description: prod.description,
            price: prod.price,
            salePrice: prod.salePrice,
            images: prod.images,
            colors: prod.colors,
            sizes: prod.sizes,
            isFeatured: prod.isFeatured,
            isCustomizable: prod.isCustomizable,
            isBestSeller: prod.isBestSeller,
            isNewArrival: prod.isNewArrival,
            rating: prod.rating,
            reviewCount: prod.reviewCount,
            seoTitle: prod.seoTitle,
            seoDescription: prod.seoDescription,
            categoryId: category.id
          }
        })

        // Add reviews for the first product
        if (prod.slug === 'eternal-rose-crochet-bouquet') {
          for (const rev of seedReviews) {
            await prisma.review.create({
              data: {
                ...rev,
                productId: createdProduct.id
              }
            })
          }
        }
      }
    }
  }
}

// Convert DB schema product into client format
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function formatProduct(p: any): Product {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (!p) return null as any
  
  let occasionsArray: string[] = []
  try {
    occasionsArray = p.occasion ? (Array.isArray(p.occasion) ? p.occasion : JSON.parse(p.occasion)) : []
  } catch {
    // handle plain text if needed
    occasionsArray = p.occasion ? [p.occasion] : []
  }

  return {
    ...p,
    images: Array.isArray(p.images) ? p.images : JSON.parse(p.images || '[]'),
    colors: Array.isArray(p.colors) ? p.colors : JSON.parse(p.colors || '[]'),
    sizes: Array.isArray(p.sizes) ? p.sizes : JSON.parse(p.sizes || '[]'),
    occasion: occasionsArray
  }
}

// Export Sanity client-like API wrapper
export const sanityClient = {
  getProducts: async (): Promise<Product[]> => {
    await ensureSeeded()
    const products = await prisma.product.findMany({
      include: { category: true },
      orderBy: { createdAt: 'desc' }
    })
    return products.map(formatProduct)
  },

  getProductBySlug: async (slug: string): Promise<Product | null> => {
    await ensureSeeded()
    const product = await prisma.product.findUnique({
      where: { slug },
      include: { category: true, reviews: { where: { isApproved: true } } }
    })
    return product ? formatProduct(product) : null
  },

  getCategories: async () => {
    await ensureSeeded()
    return await prisma.category.findMany()
  },

  getCategoryBySlug: async (slug: string) => {
    await ensureSeeded()
    return await prisma.category.findUnique({
      where: { slug },
      include: { products: true }
    })
  },

  getReviews: async (limit = 6) => {
    await ensureSeeded()
    return await prisma.review.findMany({
      where: { isApproved: true },
      take: limit,
      orderBy: { createdAt: 'desc' },
      include: { product: true }
    })
  }
}
