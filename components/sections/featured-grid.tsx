'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getSiteProducts, products as staticProducts } from '@/lib/products'
import { ProductCard } from '@/components/product-card'
import { hasCatalogPhoto } from '@/components/product-image'

const featuredSlugs = [
  'rnc-soldier-chain',
  'make-sa-great-again-tee',
  'renaissance-stars-flame-hoodie',
  'ebony-denim-mini',
  'pan-african-logo-tee',
  'girls-first-tee',
  'horny-ny-tee',
  'camo-graffiti-cap',
]

export function FeaturedGrid() {
  const [products, setProducts] = useState(staticProducts)

  useEffect(() => {
    getSiteProducts().then(setProducts)
  }, [])

  const bySlug = new Map(products.filter((product) => hasCatalogPhoto(product.image)).map((product) => [product.slug, product]))
  const featured = featuredSlugs.flatMap((slug) => {
    const product = bySlug.get(slug)
    if (!product) return []
    bySlug.delete(slug)
    return [product]
  })

  return (
    <section className="store-featured" aria-labelledby="featured-heading">
      <header className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b pb-4">
        <div>
          <h1 id="featured-heading" className="store-section-title !mb-2 uppercase">
            The RNC Archive<span className="store-accent">.</span>
          </h1>
          <p className="text-sm text-muted-foreground">Johannesburg streetwear. Y2K graphics and thrift energy.</p>
        </div>
        <Link href="/shop" className="store-label inline-flex min-h-9 items-center gap-2 hover:underline hover:underline-offset-4">
          Full catalog <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      </header>
      <div className="store-grid">
        {[...featured, ...bySlug.values()].slice(0, featuredSlugs.length).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
