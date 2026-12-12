import { hasCatalogPhoto, ProductImage } from '@/components/product-image'
import Link from 'next/link'
import type { Product } from '@/lib/products'

export function ProductCard({ product }: { product: Product }) {
  const hasPhoto = hasCatalogPhoto(product.image)

  return (
    <Link href={`/product/${product.slug}`} className="product-card group">
      {hasPhoto && (
        <div className="product-image relative aspect-square overflow-hidden">
          <ProductImage
            src={product.image}
            alt=""
            sizes="(max-width: 639px) 48vw, (max-width: 1023px) 32vw, (max-width: 1440px) 24vw, 340px"
          />
          {!product.inStock && <span className="product-status store-label">Sold out</span>}
        </div>
      )}
      <div className="product-caption">
        <p className="font-medium group-hover:underline group-hover:underline-offset-4">{product.name}</p>
        <p className="product-price">
          {!product.inStock && !hasPhoto && <span className="mr-2 text-muted-foreground">Sold out</span>}
          R{product.salePrice ?? product.price}
          {product.salePrice !== undefined && (
            <del className="ml-2 text-muted-foreground">R{product.price}</del>
          )}
        </p>
      </div>
    </Link>
  )
}
