'use client'

import { useRef } from 'react'
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react'

const SUPPLIERS = [
  {
    id: 1,
    name: 'Northside Tool',
    location: 'Atlanta, Georgia',
    rating: 5,
    logo: '/suppliers/supplier1.png',
  },
  {
    id: 2,
    name: 'EZ Equipment Rental',
    location: 'Irving, Texas',
    rating: 4,
    logo: '/suppliers/supplier2.png',
  },
  {
    id: 3,
    name: 'American Lift & Equipment',
    location: 'Alvin, Texas',
    rating: 4,
    logo: '/suppliers/supplier3.png',
  },
  {
    id: 4,
    name: 'Contender Equipment Rentals',
    location: 'Rosharon, Texas',
    rating: 4,
    logo: '/suppliers/supplier4.png',
  },
  {
    id: 5,
    name: 'S2 Subs & Solutions',
    location: 'Magnolia, Texas',
    rating: 4,
    logo: '/suppliers/supplier5.png',
  },
  {
    id: 6,
    name: 'Grand True Value Rental',
    location: 'New Orleans, Louisiana',
    rating: 4,
    logo: '/suppliers/supplier6.png',
  },
  {
    id: 7,
    name: 'Valley Equipment Rental',
    location: 'Huntsville, Alabama',
    rating: 4,
    logo: '/suppliers/supplier7.png',
  },
]

export function SuppliersCarousel() {
  const scrollContainer = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainer.current) {
      const scrollAmount = 400
      if (direction === 'left') {
        scrollContainer.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' })
      } else {
        scrollContainer.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
      }
    }
  }

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={`text-lg ${i < rating ? 'text-star' : 'text-gray-300'}`}
          >
            ★
          </span>
        ))}
      </div>
    )
  }

  return (
    <section id="ourAffiliates" className="py-24 md:py-32 bg-gradient-to-b from-white to-cream">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="mb-16 space-y-4">
          <div className="flex items-center gap-3">
            <h2 className="text-4xl md:text-5xl font-bold text-navy">Local Trusted Suppliers</h2>
            <div className="h-1 w-12 bg-peach rounded-full hidden md:block"></div>
          </div>
          <p className="text-muted max-w-2xl leading-relaxed">
            Explore top local suppliers offering reliable equipment. Scroll through trusted names, see what they offer and choose the best fit to your need.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          <div
            ref={scrollContainer}
            className="flex gap-4 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: 'none' }}
          >
            {SUPPLIERS.map((supplier) => (
              <div
                key={supplier.id}
                className="flex-shrink-0 w-72 bg-navy rounded-2xl p-8 text-white snap-center hover:shadow-2xl transition-shadow hover:scale-105"
              >
                {/* Rating */}
                <div className="mb-4">{renderStars(supplier.rating)}</div>

                {/* Logo Tile */}
                <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mb-4 overflow-hidden">
                  <img
                    src={supplier.logo}
                    alt={supplier.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Supplier Info */}
                <h3 className="text-xl font-bold mb-2">{supplier.name}</h3>
                <div className="flex items-center gap-2 text-peach">
                  <MapPin size={16} />
                  <p className="text-sm">{supplier.location}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 md:-translate-x-20 w-12 h-12 rounded-full border-2 border-peach text-peach hover:bg-peach hover:text-white transition-all flex items-center justify-center"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 md:translate-x-20 w-12 h-12 rounded-full border-2 border-peach text-peach hover:bg-peach hover:text-white transition-all flex items-center justify-center"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}
