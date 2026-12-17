'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LINKS = [
  { href: '/', label: 'Editor' },
  { href: '/feed', label: 'Feed' },
  { href: '/profile', label: 'Profile' },
]

export function SiteNav() {
    const pathname = usePathname()

  return (
    <nav className="flex h-12 items-center gap-6 border-b px-4">
      <span className="font-semibold">PixelStudio</span>
      {LINKS.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          className={
            pathname === l.href
              ? 'text-sm font-medium text-foreground'
              : 'text-sm text-muted-foreground hover:text-foreground'
          }
        >
          {l.label}
        </Link>
      ))}
    </nav>
  )
}