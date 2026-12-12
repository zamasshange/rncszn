'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { hasCatalogPhoto, ProductImage } from '@/components/product-image'
import Link from 'next/link'
import { ArrowLeft, Heart, Minus, Plus } from 'lucide-react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/sections/footer'
import { ProductCard } from '@/components/product-card'
import { getSiteProductBySlug, getSiteProducts, getStaticProductBySlug, products as staticProducts, type Product } from '@/lib/products'

export default function ProductPage() {
  const params = useParams()
  const slug = params?.slug as string

  const [product, setProduct] = useState<Product | null>(
    () => getStaticProductBySlug(slug) ?? null,
  )
  const [related, setRelated] = useState<Product[]>(() =>
    staticProducts.filter((p) => p.slug !== slug).slice(0, 4),
  )
  const [size, setSize] = useState(
    () => getStaticProductBySlug(slug)?.sizes[1] ?? getStaticProductBySlug(slug)?.sizes[0] ?? 'M',
  )
  const [qty, setQty] = useState(1)
  const [wishlisted, setWishlisted] = useState(false)

  useEffect(() => {
    const local = getStaticProductBySlug(slug) ?? null
    setProduct(local)
    if (local) setSize(local.sizes[1] ?? local.sizes[0])
    setRelated(staticProducts.filter((p) => p.slug !== slug).slice(0, 4))

    async function load() {
      const found = await getSiteProductBySlug(slug)
      if (found) {
        setProduct(found)
        setSize(found.sizes[1] ?? found.sizes[0])
      } else {
        setProduct(null)
      }
      const all = await getSiteProducts()
      setRelated(all.filter((p) => p.id !== found?.id && p.slug !== slug).slice(0, 4))
    }
    load()
  }, [slug])

  if (!product) {
    return (
      <main className="bg-background">
        <Navbar />
        <section className="mx-auto flex max-w-[1400px] flex-col items-center justify-center px-5 pt-40 pb-32 md:px-8">
          <p className="text-sm text-muted-foreground">Product not found.</p>
          <Link href="/shop" className="mt-4 text-sm underline hover:no-underline">
            Back to shop
          </Link>
        </section>
        <Footer />
      </main>
    )
  }

  const hasPhoto = hasCatalogPhoto(product.image)
  const relatedWithPhotos = related.filter((item) => hasCatalogPhoto(item.image))

  return (
    <main className="bg-background">
      <Navbar />

      <section className="store-container pt-24 md:pt-28">
        <Link href="/shop" className="store-label inline-flex items-center gap-2 hover:underline hover:underline-offset-4">
          <ArrowLeft aria-hidden="true" className="size-4" /> Back to shop
        </Link>

        <div className={hasPhoto ? "mt-5 grid items-start gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16" : "mt-5 max-w-xl pb-14"}>
          {hasPhoto && (
            <div className="product-image relative aspect-square overflow-hidden">
              <ProductImage
                src={product.image}
                alt={product.name}
                preload
                sizes="(max-width: 1023px) 100vw, 54vw"
              />
            </div>
          )}

          {/* Details */}
          <div className="lg:py-4">
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {product.collection}
            </p>
            <h1 className="mt-3 text-balance text-4xl leading-none font-extrabold tracking-[-.065em] md:text-6xl">
              {product.name}
            </h1>

            {!hasPhoto && <p className="mt-3 text-sm text-muted-foreground">Product photo unavailable.</p>}

            <div className="mt-5 flex items-center gap-3">
              {product.salePrice !== undefined ? (
                <>
                  <span className="text-2xl text-foreground">
                    R{product.salePrice}
                  </span>
                  <span className="text-lg text-muted-foreground line-through">
                    R{product.price}
                  </span>
                </>
              ) : (
                <span className="text-2xl text-foreground">
                  R{product.price}
                </span>
              )}
            </div>

            <div className="mt-8" role="group" aria-label="Size">
              <p className="store-label">Size</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    aria-pressed={size === s}
                    className={`min-w-12 border px-4 py-2.5 text-sm transition-colors ${
                      size === s
                        ? 'border-foreground bg-foreground text-background'
                        : 'border-border text-foreground hover:border-foreground/50'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Qty + actions */}
            <div className="mt-8 flex items-center gap-3">
              <div className="flex items-center rounded-full border border-border">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex size-11 items-center justify-center text-foreground"
                  aria-label="Decrease quantity"
                >
                  <Minus className="size-4" />
                </button>
                <span className="w-8 text-center text-sm">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="flex size-11 items-center justify-center text-foreground"
                  aria-label="Increase quantity"
                >
                  <Plus className="size-4" />
                </button>
              </div>
              <button
                onClick={() => setWishlisted((w) => !w)}
                className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-foreground/50"
                aria-label="Wishlist"
                aria-pressed={wishlisted}
              >
                <Heart
                  className={`size-4 ${wishlisted ? 'fill-foreground' : ''}`}
                />
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <button
                disabled={!product.inStock}
                className="store-button store-label w-full justify-center disabled:opacity-40"
              >
                {product.inStock ? 'Add to cart' : 'Sold out'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {relatedWithPhotos.length > 0 && (
        <section className="store-container py-14 md:py-20">
          <h2 className="store-section-title">
            You may also like
          </h2>
          <div className="store-grid">
            {relatedWithPhotos.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}
