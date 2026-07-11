'use client'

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
  Shovel,
  Pipette,
  Droplets,
  Truck,
  Spade,
} from 'lucide-react'
import { useState } from 'react'

const CATEGORIES = [
  { id: 1, name: 'Cranes', icon: Copy, image: '/equipment/crane.png' },
  { id: 2, name: 'Earthmoving', icon: Pickaxe, image: '/equipment/excavator.png' },
  { id: 3, name: 'Lawn and Landscape', icon: Leaf },
  { id: 4, name: 'Compaction', icon: Grid3x3, image: '/equipment/compactor.png' },
  { id: 5, name: 'Air Compressors', icon: Wind },
  { id: 6, name: 'Forklift & Handling', icon: Package, image: '/equipment/forklift.png' },
  { id: 7, name: 'Work Platforms', icon: Layers },
  { id: 8, name: 'Trenching', icon: Drill },
  { id: 9, name: 'Sanitation', icon: Droplet },
  { id: 10, name: 'Power & Lighting', icon: Zap },
  { id: 11, name: 'Scaffolding', icon: Hammer },
  { id: 12, name: 'HVAC', icon: Radio },
  { id: 13, name: 'Storage', icon: Box },
  { id: 14, name: 'Concrete & Paving', icon: Square, image: '/equipment/mixer.png' },
  { id: 15, name: 'Traffic Safety', icon: AlertTriangle },
  { id: 16, name: 'Flooring', icon: Shovel },
  { id: 17, name: 'Plumbing', icon: Pipette },
  { id: 18, name: 'Pumps', icon: Droplets },
  { id: 19, name: 'Vehicles', icon: Truck },
  { id: 20, name: 'Hand Tools', icon: Wrench, image: '/equipment/drill.png' },
]

function Square({ className }: { className?: string }) {
  return (
    <div className={`w-6 h-6 border-2 border-current rounded ${className}`} />
  )
}

export function CategoriesGrid() {
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null)

  return (
    <section className="py-20 px-4 md:px-6 bg-gradient-to-b from-white to-cream-deep">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4 text-balance">
            Equipment Categories
          </h2>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Browse through 20+ categories of construction equipment to find exactly what you need
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {CATEGORIES.map((category) => {
            const IconComponent = category.icon
            const isSelected = selectedCategory === category.id

            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(isSelected ? null : category.id)}
                className={`group p-6 rounded-lg border-2 transition-all duration-300 flex flex-col items-center text-center ${
                  isSelected
                    ? 'border-peach bg-peach-dark/5 shadow-lg scale-105'
                    : 'border-cream-deep bg-white hover:border-peach hover:shadow-md'
                }`}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-3 transition-colors ${
                  isSelected
                    ? 'bg-peach text-navy'
                    : 'bg-cream text-navy group-hover:bg-peach group-hover:text-white'
                }`}>
                  <IconComponent size={24} />
                </div>
                <h3 className={`font-semibold text-sm transition-colors ${
                  isSelected ? 'text-navy' : 'text-navy'
                }`}>
                  {category.name}
                </h3>
              </button>
            )
          })}
        </div>

        {selectedCategory !== null && (
          <div className="mt-12 p-8 bg-white rounded-lg border-2 border-peach shadow-lg animate-in fade-in">
            {(() => {
              const category = CATEGORIES.find(c => c.id === selectedCategory)
              return (
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-navy mb-4">{category?.name}</h3>
                  <p className="text-muted text-lg mb-6">
                    Explore available equipment in the {category?.name.toLowerCase()} category and rent from trusted local suppliers.
                  </p>
                  <button className="bg-peach hover:bg-peach-dark text-white font-semibold px-8 py-3 rounded-lg transition-colors">
                    Browse Equipment
                  </button>
                </div>
              )
            })()}
          </div>
        )}
      </div>
    </section>
  )
}
