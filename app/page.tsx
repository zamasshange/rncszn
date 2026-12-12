import Image from 'next/image'
import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { FeaturedGrid } from '@/components/sections/featured-grid'
import { Footer } from '@/components/sections/footer'

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="store-container">
        <section className="store-hero" aria-labelledby="home-title">
          <div className="store-hero-copy">
            <p className="store-label">South African streetwear</p>
            <h1 id="home-title" className="store-display">
              The<br />Collection<span className="store-accent">.</span>
            </h1>
            <Link href="/shop" className="store-button store-label">
              Shop the collection <ArrowUpRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
          <div className="store-hero-image">
            <Image
              src="/hero-editorial.png"
              alt="Renaissance campaign portrait with hot-pink graphics"
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1440px) 44vw, 620px"
              preload
              className="scale-[1.12] object-cover object-[center_42%]"
            />
          </div>
        </section>

        <FeaturedGrid />

        <div className="flex justify-center pb-16 md:pb-20">
          <Link href="/shop" className="store-button store-button-outline store-label">
            Browse all products <ArrowDownRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
