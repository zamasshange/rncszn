import Image from 'next/image'

type PhotoCrop = readonly [top: number, bottom: number, left?: number, right?: number, clipPath?: string]

const mowaShortsOutline = `polygon(
  81.00% 22.00%, 80.56% 21.67%, 61.44% 23.89%, 50.56% 24.44%, 42.33% 24.44%,
  27.33% 23.56%, 15.22% 23.89%, 14.56% 24.11%, 14.33% 25.11%, 14.78% 28.78%,
  15.78% 33.00%, 15.78% 34.78%, 15.33% 37.67%, 13.89% 42.89%, 10.56% 52.00%,
  6.89% 64.22%, 6.78% 66.89%, 7.11% 67.33%, 7.78% 67.56%, 12.56% 67.78%,
  20.78% 69.67%, 29.56% 72.78%, 34.78% 74.00%, 36.67% 74.67%, 40.56% 77.78%,
  41.78% 78.22%, 46.67% 78.56%, 47.44% 77.89%, 47.78% 76.67%, 48.44% 76.11%,
  49.00% 76.11%, 50.00% 77.78%, 51.56% 79.11%, 52.00% 79.11%, 52.67% 78.56%,
  53.67% 76.56%, 54.11% 76.22%, 68.22% 72.67%, 72.11% 70.89%, 74.11% 69.67%,
  78.00% 68.89%, 86.00% 68.11%, 90.67% 67.33%, 91.11% 66.56%, 91.00% 65.11%,
  88.56% 54.56%, 83.11% 38.22%, 82.56% 34.78%, 81.67% 25.33%, 81.22% 24.00%
)`

// Pixel bounds of the photo inside each 900 × 900 legacy asset.
// The MOWA outline follows the original garment edge inside its photo.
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
  'mowa-shorts': [176, 731, 17, 863, mowaShortsOutline],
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
  const [top, bottom, left = 0, right = sourceSize, clipPath] = crop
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
          clipPath,
        }}
      >
        <Image src={src} alt={alt} fill sizes={sizes} preload={preload} />
      </div>
    </div>
  )
}
