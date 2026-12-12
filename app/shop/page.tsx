'use client'

import { useEffect, useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/sections/footer'
import { ProductCard } from '@/components/product-card'
import { hasCatalogPhoto } from '@/components/product-image'
import { getSiteProducts, products as staticProducts } from '@/lib/products'

const sorts = [
  { key: 'new', label: 'Newest' },
  { key: 'low', label: 'Price: Low to High' },
  { key: 'high', label: 'Price: High to Low' },
] as const

export default function ShopPage() {
  const [allProducts, setAllProducts] = useState(staticProducts)
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState<(typeof sorts)[number]['key']>('new')

  useEffect(() => {
    getSiteProducts().then(setAllProducts)
  }, [])

  const categories = [...new Set(allProducts.map((product) => product.category).filter(Boolean))].sort()
  const selectedCategory = categories.includes(category) ? category : ''
  const products = allProducts.filter((product) => !selectedCategory || product.category === selectedCategory)

  if (sort !== 'new') {
    const direction = sort === 'low' ? 1 : -1
    products.sort((a, b) => direction * ((a.salePrice ?? a.price) - (b.salePrice ?? b.price)))
  }

  const photographed = products.filter((product) => hasCatalogPhoto(product.image))
  const awaitingPhotos = products.filter((product) => !hasCatalogPhoto(product.image))

  return (
    <>
      <Navbar />
      <main className="store-container store-shop">
        <h1 className="store-display">Shop<span className="store-accent">.</span></h1>
        <div className="shop-toolbar">
          <div className="shop-filters" role="group" aria-label="Product category">
            <button
              type="button"
              aria-pressed={!selectedCategory}
              className="store-label shop-filter"
              onClick={() => setCategory('')}
            >
              All
            </button>
            {categories.map((name) => (
              <button
                type="button"
                key={name}
                aria-pressed={selectedCategory === name}
                className="store-label shop-filter"
                onClick={() => setCategory(name)}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-4">
            <p className="store-label text-muted-foreground" aria-live="polite">
              {products.length} {products.length === 1 ? 'piece' : 'pieces'}
            </p>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as typeof sort)}
              className="store-label cursor-pointer bg-transparent py-2"
              aria-label="Sort products"
            >
              {sorts.map(({ key, label }) => <option key={key} value={key}>{label}</option>)}
            </select>
          </div>
        </div>
        {photographed.length > 0 && (
          <div className="store-grid">
            {photographed.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
        {awaitingPhotos.length > 0 && (
          <section aria-labelledby="archive-list-heading" className="mt-10 border-t pt-6">
            <h2 id="archive-list-heading" className="store-section-title">More from the archive</h2>
            <ul className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
              {awaitingPhotos.map((product) => (
                <li key={product.id} className="border-b py-3">
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </>
  )
}
