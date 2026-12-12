'use client'

import { useEffect, useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/sections/footer'
import { ProductCard } from '@/components/product-card'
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
        <div className="store-grid">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </main>
      <Footer />
    </>
  )
}
