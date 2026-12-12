import Image from 'next/image'

// These photos come from cropped catalog sheets. Use an original photo when one is available.
const photosToReplace = new Set([
  '/products/bdg-astronaut-black-tee.png',
  '/products/bdg-astronaut-white-tee.png',
  '/products/bdg-block-logo-tee.png',
  '/products/bdg-chrome-figure-tee.png',
  '/products/bdg-diamond-figure-tee.png',
  '/products/billion-dollar-gang-crewneck.png',
  '/products/crimson-angels-beanie.png',
  '/products/crimson-heart-tee.png',
  '/products/crimson-lagos-crest-crew.png',
  '/products/crimson-monroe-crew.png',
  '/products/crimson-polo.png',
  '/products/crimson-script-hoodie.png',
  '/products/crimson-side-tank.png',
  '/products/crimson-sleeve-script-crew.png',
  '/products/faces-grid-tee.png',
  '/products/flame-side-shorts.png',
  '/products/girls-first-baby-tee.png',
  '/products/halo-girl-tank.png',
  '/products/i-heart-renaissance-tee.png',
  '/products/infant-boys-club-tee.png',
  '/products/jack-portrait-tee.png',
  '/products/logo-seat-joggers.png',
  '/products/love-tag-baby-tee.png',
  '/products/love-tag-tee.png',
  '/products/mowa-shorts.png',
  '/products/naked-denim-mini.png',
  '/products/renaissance-00-jersey.png',
  '/products/renaissance-eagles-hoodie.png',
  '/products/renaissance-lnd-crop.png',
  '/products/renaissance-logo-crewneck.png',
  '/products/renaissance-logo-hoodie.png',
  '/products/so-sick-tee.png',
  '/products/vertical-logo-sweats.png',
  '/products/we-are-fucking-angry-tee.png',
])

export function hasCatalogPhoto(src: string) {
  return Boolean(src) && src !== '/placeholder.svg' && !photosToReplace.has(src)
}

type ProductImageProps = {
  src: string
  alt: string
  sizes: string
  preload?: boolean
}

export function ProductImage({ src, alt, sizes, preload }: ProductImageProps) {
  if (!hasCatalogPhoto(src)) return null

  return <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-contain p-[8%]" />
}
