import Image from 'next/image'

type PhotoCrop = readonly [top: number, bottom: number, left?: number, right?: number]

// Pixel bounds of the photo inside each 900 × 900 legacy asset.
// These trims remove the outer padding without tracing the garment.
const archiveCrops: Partial<Record<string, PhotoCrop>> = {
  'bdg-astronaut-black-tee': [100, 800],
  'bdg-astronaut-white-tee': [102, 797],
  'bdg-block-logo-tee': [100, 800],
  'bdg-chrome-figure-tee': [100, 799],
  'bdg-diamond-figure-tee': [102, 797],
  'billion-dollar-gang-crewneck': [47, 853],
  'crimson-angels-beanie': [31, 869],
  'crimson-heart-tee': [98, 802],
  'crimson-lagos-crest-crew': [23, 877],
  'crimson-monroe-crew': [23, 877],
  'crimson-polo': [23, 877],
  'crimson-script-hoodie': [23, 877],
  'crimson-side-tank': [23, 877],
  'crimson-sleeve-script-crew': [23, 877],
  'faces-grid-tee': [70, 830],
  'flame-side-shorts': [0, 900, 21, 879],
  'girls-first-baby-tee': [65, 834],
  'halo-girl-tank': [65, 834],
  'i-heart-renaissance-tee': [72, 827],
  'infant-boys-club-tee': [72, 828],
  'jack-portrait-tee': [70, 830],
  'logo-seat-joggers': [0, 900, 21, 879],
  'love-tag-baby-tee': [65, 834],
  'love-tag-tee': [70, 830],
  'mowa-shorts': [65, 834],
  'naked-denim-mini': [65, 834],
  'renaissance-00-jersey': [70, 830],
  'renaissance-eagles-hoodie': [48, 851],
  'renaissance-lnd-crop': [74, 825],
  'renaissance-logo-crewneck': [0, 900, 45, 855],
  'renaissance-logo-hoodie': [0, 900, 43, 856],
  'so-sick-tee': [72, 828],
  'vertical-logo-sweats': [0, 900, 23, 877],
  'we-are-fucking-angry-tee': [98, 801],
}

export function hasCatalogPhoto(src: string) {
  return Boolean(src) && src !== '/placeholder.svg'
}

type ProductImageProps = {
  src: string
  alt: string
  sizes: string
  preload?: boolean
}

export function ProductImage({ src, alt, sizes, preload }: ProductImageProps) {
  if (!hasCatalogPhoto(src)) return null

  const slug = /^\/products\/([a-z0-9-]+)\.png$/.exec(src)?.[1]
  const crop = slug ? archiveCrops[slug] : undefined

  if (!crop) {
    return <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-contain p-[8%]" />
  }

  const sourceSize = 900
  const [top, bottom, left = 0, right = sourceSize] = crop
  const width = right - left
  const height = bottom - top
  const scale = 84 / Math.max(width, height)

  return (
    <div
      className="absolute inset-1/2 overflow-hidden -translate-x-1/2 -translate-y-1/2"
      style={{ width: `${width * scale}%`, height: `${height * scale}%` }}
    >
      <div
        className="absolute"
        style={{
          width: `${sourceSize / width * 100}%`,
          height: `${sourceSize / height * 100}%`,
          left: `${-left / width * 100}%`,
          top: `${-top / height * 100}%`,
        }}
      >
        <Image src={src} alt={alt} fill sizes={sizes} preload={preload} />
      </div>
    </div>
  )
}
