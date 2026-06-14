// app/page.tsx
import { sanityClient } from '@/lib/sanity/client'
import { HeroBanner } from '@/components/home/HeroBanner'
import { OccasionChips } from '@/components/home/OccasionChips'
import { BestSellers } from '@/components/home/BestSellers'
import { CategoryGrid } from '@/components/home/CategoryGrid'
import { BrandStory } from '@/components/home/BrandStory'
import { NewArrivals } from '@/components/home/NewArrivals'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { CustomerReviews } from '@/components/home/CustomerReviews'
import { InstagramGallery } from '@/components/home/InstagramGallery'
import { CustomOrderCTA } from '@/components/home/CustomOrderCTA'
import { FAQAccordion } from '@/components/home/FAQAccordion'
import { NewsletterStrip } from '@/components/home/NewsletterStrip'
import { Footer } from '@/components/layout/Footer'

export const revalidate = 3600 // ISR revalidate every hour

export default async function HomePage() {
  const products = await sanityClient.getProducts()
  const reviews = await sanityClient.getReviews()

  return (
    <div className="flex flex-col min-h-screen">
      <HeroBanner />
      <OccasionChips />
      <BestSellers products={products} />
      <CategoryGrid />
      <BrandStory />
      <NewArrivals products={products} />
      <WhyChooseUs />
      <CustomerReviews reviews={reviews} />
      <InstagramGallery />
      <CustomOrderCTA />
      <FAQAccordion />
      <NewsletterStrip />
      <Footer />
    </div>
  )
}
