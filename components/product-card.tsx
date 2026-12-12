import Image from 'next/image'
import Link from 'next/link'
import type { Product } from '@/lib/products'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.slug}`} className="product-card group">
      <div className="product-image relative aspect-square overflow-hidden">
        <Image
          src={product.image || '/placeholder.svg'}
          alt=""
          fill
          sizes="(max-width: 639px) 48vw, (max-width: 1023px) 32vw, (max-width: 1440px) 24vw, 340px"
          className="object-contain p-[9%] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.04]"
        />
        {!product.inStock && <span className="product-status store-label">Sold out</span>}
      </div>
      <div className="product-caption">
        <p className="font-medium group-hover:underline group-hover:underline-offset-4">{product.name}</p>
        <p className="product-price">
          R{product.salePrice ?? product.price}
          {product.salePrice !== undefined && (
            <del className="ml-2 text-muted-foreground">R{product.price}</del>
          )}
        </p>
      </div>
    </Link>
  )
}
