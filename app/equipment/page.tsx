'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { EQUIPMENT_CATALOG } from '@/lib/equipment-catalog'
import { ArrowLeft, ShoppingCart } from 'lucide-react'

export default function EquipmentPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const categories = Array.from(new Set(EQUIPMENT_CATALOG.map((eq) => eq.category)))
  const filteredEquipment = selectedCategory
    ? EQUIPMENT_CATALOG.filter((eq) => eq.category === selectedCategory)
    : EQUIPMENT_CATALOG

  return (
    <main className="min-h-screen bg-cream">
      <Header />

      <section className="py-12 md:py-20 bg-gradient-to-r from-cream to-cream-deep">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-peach hover:text-peach-dark mb-6 transition-colors"
          >
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          <h1 className="text-5xl md:text-6xl font-bold text-ink mb-4">Equipment Catalog</h1>
          <p className="text-xl text-muted max-w-2xl">Browse and rent from our complete equipment inventory</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Sidebar - Categories */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-20">
              <h3 className="text-lg font-bold text-ink mb-4">Categories</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                    selectedCategory === null
                      ? 'bg-peach text-white'
                      : 'text-ink hover:bg-cream-deep'
                  }`}
                >
                  All Equipment
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors text-sm ${
                      selectedCategory === category
                        ? 'bg-peach text-white'
                        : 'text-ink hover:bg-cream-deep'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content - Equipment Grid */}
          <div className="md:col-span-3">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-ink">
                {selectedCategory ? selectedCategory : 'All Equipment'} ({filteredEquipment.length})
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEquipment.map((equipment) => (
                <div
                  key={equipment.id}
                  className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
                >
                  {/* Equipment Image */}
                  <div className="aspect-square bg-cream-deep flex items-center justify-center overflow-hidden">
                    <img
                      src={equipment.image}
                      alt={equipment.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>

                  {/* Equipment Details */}
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-ink mb-2">{equipment.name}</h3>
                    <p className="text-sm text-muted mb-3 line-clamp-2">{equipment.description}</p>

                    {/* Specs */}
                    <div className="mb-4 space-y-1">
                      {equipment.specs.slice(0, 2).map((spec, i) => (
                        <p key={i} className="text-xs text-muted">
                          {spec}
                        </p>
                      ))}
                    </div>

                    {/* Price and CTA */}
                    <div className="flex items-center justify-between pt-4 border-t border-cream-deep">
                      <div>
                        <p className="text-2xl font-bold text-peach">${equipment.price}</p>
                        <p className="text-xs text-muted">per {equipment.priceUnit}</p>
                      </div>
                      <button className="bg-peach hover:bg-peach-dark text-white p-3 rounded-lg transition-colors flex items-center justify-center">
                        <ShoppingCart size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
