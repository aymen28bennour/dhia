'use client'

import { useState } from 'react'
import {
  Copy,
  Pickaxe,
  Leaf,
  Grid3x3,
  Wind,
  Package,
  Layers,
  Drill,
  Droplet,
  Zap,
  Hammer,
  Radio,
  Box,
  Wrench,
  AlertTriangle,
  Square,
  Pipette,
  Droplets,
  Truck,
  Shovel,
} from 'lucide-react'

const CATEGORIES = [
  { id: 1, name: 'Cranes', icon: Copy },
  { id: 2, name: 'Earthmoving', icon: Pickaxe },
  { id: 3, name: 'Lawn and Landscape', icon: Leaf },
  { id: 4, name: 'Compaction', icon: Grid3x3 },
  { id: 5, name: 'Air Compressors and Tools', icon: Wind },
  { id: 6, name: 'Forklift and Material Handling', icon: Package },
  { id: 7, name: 'Mobile Elevated Work Platform', icon: Layers },
  { id: 8, name: 'Trenching and Shoring', icon: Drill },
  { id: 9, name: 'Sanitation', icon: Droplet },
  { id: 10, name: 'Power Generation & Lighting', icon: Zap },
  { id: 11, name: 'Scaffolding and Ladders', icon: Hammer },
  { id: 12, name: 'HVAC', icon: Radio },
  { id: 13, name: 'Storage Containers & Site', icon: Box },
  { id: 14, name: 'Concrete Paving and Masonry', icon: Square },
  { id: 15, name: 'Traffic Control and Safety', icon: AlertTriangle },
  { id: 16, name: 'Floor and Surface', icon: Shovel },
  { id: 17, name: 'Plumbing and Electrical', icon: Pipette },
  { id: 18, name: 'Pumps', icon: Droplets },
  { id: 19, name: 'Vehicles and Trailers', icon: Truck },
  { id: 20, name: 'Hand Tools', icon: Wrench },
]

export function CategoriesCircular() {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null)
  const [isMobile, setIsMobile] = useState(typeof window !== 'undefined' && window.innerWidth < 768)

  const selectedCat = CATEGORIES.find((c) => c.id === selectedCategory)

  return (
    <section id="categories" className="py-24 md:py-32 bg-gradient-to-b from-cream to-cream-deep relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-ink mb-4">Equipment Categories</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Browse through all available categories to find what you need
          </p>
        </div>

        {/* Desktop: Circular Layout */}
        <div className="hidden md:block relative h-[600px]">
          {/* Center Pill */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-48 h-48 flex items-center justify-center">
              {selectedCat ? (
                <div className="text-center bg-peach rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                  <selectedCat.icon size={48} className="mx-auto mb-3 text-white" />
                  <h3 className="text-xl font-bold text-white mb-2">{selectedCat.name}</h3>
                  <p className="text-sm text-white/90">Click to explore</p>
                </div>
              ) : (
                <div className="text-center bg-cream-deep rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-ink mb-2">Select a category to explore available equipment</h3>
                </div>
              )}
            </div>
          </div>

          {/* Orbiting Categories */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-[500px] h-[500px]">
              {CATEGORIES.map((category, index) => {
                const angle = (index / CATEGORIES.length) * Math.PI * 2 - Math.PI / 2
                const radius = 200
                const x = Math.cos(angle) * radius
                const y = Math.sin(angle) * radius

                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`absolute w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer transform hover:scale-110 ${
                      selectedCategory === category.id
                        ? 'bg-peach text-white shadow-lg scale-110'
                        : 'bg-white text-ink shadow-md hover:shadow-lg border-2 border-peach/20'
                    }`}
                    style={{
                      left: `calc(50% + ${x}px)`,
                      top: `calc(50% + ${y}px)`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    title={category.name}
                  >
                    <div className="flex flex-col items-center gap-1">
                      <category.icon size={24} />
                      <span className="text-xs font-semibold text-center line-clamp-2">{category.name}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Mobile: Grid Layout */}
        <div className="md:hidden">
          <div className="grid grid-cols-2 gap-4">
            {CATEGORIES.map((category) => {
              const Icon = category.icon
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`p-6 rounded-xl transition-all duration-300 flex flex-col items-center gap-3 ${
                    selectedCategory === category.id
                      ? 'bg-peach text-white shadow-lg scale-105'
                      : 'bg-white text-ink shadow-md border-2 border-peach/20 hover:border-peach hover:shadow-lg'
                  }`}
                >
                  <Icon size={32} />
                  <span className="text-xs font-semibold text-center line-clamp-2">{category.name}</span>
                </button>
              )
            })}
          </div>

          {/* Mobile: Selected Category Card */}
          {selectedCat && (
            <div className="mt-8 bg-peach rounded-2xl p-6 text-white text-center shadow-lg">
              <selectedCat.icon size={48} className="mx-auto mb-3" />
              <h3 className="text-xl font-bold mb-2">{selectedCat.name}</h3>
              <p className="text-sm opacity-90">Tap to explore equipment in this category</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
