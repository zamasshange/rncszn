import Link from 'next/link'

const links = [
  { label: 'About', href: '/about' },
  { label: 'Faces', href: '/renaissance-faces' },
  { label: 'Join', href: '/join' },
  { label: 'Contact', href: '/contact' },
  { label: 'Account', href: '/account' },
  { label: 'Instagram', href: 'https://www.instagram.com/renaissance.szn/' },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="store-container site-footer-content">
        <Link href="/" className="store-label font-bold">© {new Date().getFullYear()} Renaissance</Link>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-3">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} className="store-label hover:underline hover:underline-offset-4">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
