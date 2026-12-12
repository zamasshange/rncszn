'use client'

import { useEffect, useState } from 'react'
import { getSiteProducts, products as staticProducts } from '@/lib/products'
import { ProductCard } from '@/components/product-card'

export function FeaturedGrid() {
  const [products, setProducts] = useState(staticProducts)

  useEffect(() => {
    getSiteProducts().then(setProducts)
  }, [])

  return (
    <section className="store-featured" aria-labelledby="featured-heading">
      <h2 id="featured-heading" className="store-section-title">Featured pieces</h2>
      <div className="store-grid">
        {products.slice(0, 8).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}
