import Image from 'next/image'
import Link from 'next/link'
import { ShoppingBag } from 'lucide-react'

export function Navbar() {
  return (
    <header className="site-header">
      <nav aria-label="Main navigation" className="store-container site-nav">
        <Link href="/shop" className="store-label site-nav-link">Shop</Link>
        <Link href="/" aria-label="Renaissance home" className="site-logo">
          <Image
            src="/renaissance-logo-dark.png"
            alt=""
            width={1096}
            height={460}
            loading="eager"
            className="h-auto w-full"
          />
        </Link>
        <Link href="/cart" className="store-label site-nav-link justify-self-end">
          <ShoppingBag aria-hidden="true" className="size-4" strokeWidth={1.5} />
          Cart
        </Link>
      </nav>
    </header>
  )
}
