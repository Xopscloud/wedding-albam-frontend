"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname()

  // Hide navbar entirely on the landing page to create a clean intro
  if (pathname === '/landing' || pathname === '/landing/') return null

  return (
    <nav className="bg-white/60 backdrop-blur-sm border-b py-4">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl hover:opacity-80 transition">The Moments</Link>
        <div className="space-x-4">
          <Link href="/moments" className="text-sm hover:underline">Moments</Link>
          <Link href="/gallery" className="text-sm hover:underline">Gallery</Link>
          <Link href="/albums" className="text-sm hover:underline">Albums</Link>
        </div>
      </div>
    </nav>
  )
}
