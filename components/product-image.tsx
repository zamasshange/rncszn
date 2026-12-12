import Image from 'next/image'
import { productOutlines } from '@/lib/product-outlines'

type ProductImageProps = {
  src: string
  alt: string
  sizes: string
  preload?: boolean
}

const sourceSize = 255
const maximumCoverage = 76

export function ProductImage({ src, alt, sizes, preload }: ProductImageProps) {
  const slug = /^\/products\/([a-z0-9-]+)\.png$/.exec(src)?.[1]
  const outline = slug ? productOutlines[slug] : undefined

  if (!outline) {
    return <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-contain p-[8%]" />
  }

  const [left, top, right, bottom, packed] = outline
  const scale = maximumCoverage / Math.max(right - left, bottom - top)
  const points = atob(packed)
  const vertices = []

  for (let index = 0; index < points.length; index += 2) {
    const x = points.charCodeAt(index) * 100 / sourceSize
    const y = points.charCodeAt(index + 1) * 100 / sourceSize
    vertices.push(`${x.toFixed(2)}% ${y.toFixed(2)}%`)
  }

  return (
    <div
      className="absolute"
      style={{
        width: `${sourceSize * scale}%`,
        height: `${sourceSize * scale}%`,
        left: `${50 - (left + right) * scale / 2}%`,
        top: `${50 - (top + bottom) * scale / 2}%`,
        clipPath: `polygon(${vertices.join(', ')})`,
      }}
    >
      <Image src={src} alt={alt} fill sizes={sizes} preload={preload} />
    </div>
  )
}
