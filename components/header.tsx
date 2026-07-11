'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search, Menu, X, MapPin } from 'lucide-react'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0 hover:opacity-90 transition-opacity">
          <Image
            src="/logo/logo.png"
            alt="Derental"
            width={240}
            height={80}
            className="h-20 w-auto"
            priority
            unoptimized
          />
        </Link>

        {/* Booking Bar - hidden on mobile, centered */}
        <div className="hidden lg:flex items-center gap-2 bg-white rounded-full px-5 py-2.5 shadow-md border border-cream-deep flex-1 mx-6 max-w-2xl">
          <select className="bg-transparent text-sm text-ink outline-none min-w-[130px] font-medium">
            <option>Select Equipment</option>
          </select>
          <div className="w-px h-5 bg-cream-deep opacity-50"></div>
          <input
            type="text"
            placeholder="Select your location"
            className="bg-transparent text-sm text-ink outline-none flex-1 min-w-[120px] font-medium"
          />
          <div className="w-px h-5 bg-cream-deep opacity-50"></div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <input
              type="date"
              defaultValue="2026-07-10"
              className="bg-transparent text-sm text-ink outline-none w-24 font-medium"
            />
            <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">✓</div>
          </div>
          <div className="w-px h-5 bg-cream-deep opacity-50"></div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <input
              type="date"
              defaultValue="2026-07-17"
              className="bg-transparent text-sm text-ink outline-none w-24 font-medium"
            />
            <div className="w-4 h-4 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">✓</div>
          </div>
          <button className="text-peach hover:text-peach-dark transition-colors p-1 flex-shrink-0">
            <Search size={18} />
          </button>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <Link href="/" className="hidden md:inline text-navy font-medium text-sm hover:text-peach transition-colors">
            Sign in
          </Link>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-navy hover:text-peach transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-4 space-y-3">
            {/* Navigation Links */}
            <Link href="/equipment" className="block text-navy font-medium text-sm hover:text-peach transition-colors py-2">
              Equipment Catalog
            </Link>
            <Link href="/locations" className="block text-navy font-medium text-sm hover:text-peach transition-colors py-2">
              Locations
            </Link>
            <Link href="/demo" className="block text-navy font-medium text-sm hover:text-peach transition-colors py-2">
              Book Demo
            </Link>
            <hr className="my-2" />
            <select className="w-full bg-cream text-sm text-ink outline-none px-3 py-2 rounded-lg">
              <option>Select Equipment</option>
            </select>
            <input
              type="text"
              placeholder="Select your location"
              className="w-full bg-cream text-sm text-ink outline-none px-3 py-2 rounded-lg"
            />
            <div className="flex gap-2">
              <div className="flex-1">
                <input
                  type="date"
                  defaultValue="2026-07-10"
                  className="w-full bg-cream text-sm text-ink outline-none px-3 py-2 rounded-lg"
                />
              </div>
              <div className="flex-1">
                <input
                  type="date"
                  defaultValue="2026-07-17"
                  className="w-full bg-cream text-sm text-ink outline-none px-3 py-2 rounded-lg"
                />
              </div>
            </div>
            <button className="w-full bg-peach text-white py-2 rounded-lg font-medium hover:bg-peach-dark transition-colors flex items-center justify-center gap-2">
              <Search size={18} /> Search
            </button>
            <Link href="/" className="block text-navy font-medium text-sm hover:text-peach transition-colors py-2">
              Sign in
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
