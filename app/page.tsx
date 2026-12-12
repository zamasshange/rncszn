import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { FeaturedGrid } from '@/components/sections/featured-grid'
import { Footer } from '@/components/sections/footer'

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="store-container">
        <FeaturedGrid />
        <div className="flex justify-center pb-16 md:pb-20">
          <Link href="/shop" className="store-button store-button-outline store-label">
            Shop all <ArrowUpRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
