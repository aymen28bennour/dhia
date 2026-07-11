'use client'

import { useState, useMemo } from 'react'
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

export function CategoriesRadial() {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null)

  const radialPositions = useMemo(() => {
    const positions: Record<number, { x: number; y: number }> = {}
    const radius = 280
    const centerX = 50
    const centerY = 50

    CATEGORIES.forEach((category, index) => {
      const angle = (index / CATEGORIES.length) * Math.PI * 2 - Math.PI / 2
      const x = centerX + (radius / 400) * Math.cos(angle) * 100
      const y = centerY + (radius / 400) * Math.sin(angle) * 100

      positions[category.id] = { x, y }
    })

    return positions
  }, [])

  return (
    <section id="categories" className="py-16 md:py-24 bg-white relative overflow-hidden">
      {/* Watermark Background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: 'url(/city-skyline.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-3">Equipment Categories</h2>
          <p className="text-muted max-w-2xl mx-auto leading-relaxed">
            Browse the categories to find what you are looking for
          </p>
        </div>

        {/* Desktop Radial Layout */}
        <div className="hidden md:block relative aspect-square max-w-2xl mx-auto mb-12">
          {/* Center Pill */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="bg-cream-deep px-8 py-4 rounded-full text-center whitespace-nowrap text-sm font-medium text-ink">
              {selectedCategory
                ? `${CATEGORIES.find((c) => c.id === selectedCategory)?.name}`
                : 'Select a category to explore available equipment'}
            </div>
          </div>

          {/* Radial Category Items */}
          {CATEGORIES.map((category) => {
            const Icon = category.icon
            const pos = radialPositions[category.id]
            const isSelected = selectedCategory === category.id

            return (
              <div
                key={category.id}
                className="absolute w-24 h-24"
                style={{
                  left: `${pos.x}%`,
                  top: `${pos.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <button
                  onClick={() =>
                    setSelectedCategory(isSelected ? null : category.id)
                  }
                  className={`w-full h-full rounded-xl flex flex-col items-center justify-center transition-all duration-300 p-2 text-center ${
                    isSelected
                      ? 'bg-peach text-white shadow-lg scale-110'
                      : 'bg-white text-ink border border-gray-200 hover:border-peach hover:shadow-md'
                  }`}
                  title={category.name}
                >
                  <Icon size={24} className="mb-1" />
                  <span className="text-xs font-semibold leading-tight line-clamp-2">
                    {category.name}
                  </span>
                </button>
              </div>
            )
          })}
        </div>

        {/* Mobile Grid Layout */}
        <div className="md:hidden">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {CATEGORIES.map((category) => {
              const Icon = category.icon
              const isSelected = selectedCategory === category.id

              return (
                <button
                  key={category.id}
                  onClick={() =>
                    setSelectedCategory(isSelected ? null : category.id)
                  }
                  className={`p-4 rounded-xl flex flex-col items-center justify-center text-center transition-all duration-300 ${
                    isSelected
                      ? 'bg-peach text-white shadow-lg'
                      : 'bg-white text-ink border border-gray-200 hover:border-peach'
                  }`}
                >
                  <Icon size={28} className="mb-2" />
                  <span className="text-xs font-semibold line-clamp-2">
                    {category.name}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
