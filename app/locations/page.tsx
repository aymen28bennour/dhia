'use client'

import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ArrowLeft, MapPin, Phone, Clock, Navigation } from 'lucide-react'

const LOCATIONS = [
  {
    id: 1,
    name: 'Atlanta, Georgia',
    company: 'Northside Tool',
    address: '1234 Industrial Way, Atlanta, GA 30301',
    phone: '(404) 555-0101',
    hours: 'Mon-Fri: 7am-6pm, Sat: 8am-4pm',
    equipment_count: 150,
  },
  {
    id: 2,
    name: 'Irving, Texas',
    company: 'EZ Equipment Rental',
    address: '5678 Equipment Blvd, Irving, TX 75014',
    phone: '(972) 555-0202',
    hours: 'Mon-Fri: 6am-7pm, Sat: 9am-5pm',
    equipment_count: 200,
  },
  {
    id: 3,
    name: 'Alvin, Texas',
    company: 'American Lift & Equipment',
    address: '9012 Machinery Rd, Alvin, TX 77511',
    phone: '(281) 555-0303',
    hours: 'Mon-Fri: 7am-6pm, Sat: 8am-4pm',
    equipment_count: 175,
  },
  {
    id: 4,
    name: 'Rosharon, Texas',
    company: 'Contender Equipment Rentals',
    address: '3456 Construction Ave, Rosharon, TX 77583',
    phone: '(281) 555-0404',
    hours: 'Mon-Fri: 6am-7pm, Sat: 9am-5pm',
    equipment_count: 160,
  },
  {
    id: 5,
    name: 'Magnolia, Texas',
    company: 'S2 Subs & Solutions',
    address: '7890 Industrial Park, Magnolia, TX 77354',
    phone: '(281) 555-0505',
    hours: 'Mon-Fri: 7am-6pm, Sat: 8am-4pm',
    equipment_count: 140,
  },
  {
    id: 6,
    name: 'New Orleans, Louisiana',
    company: 'Grand True Value Rental',
    address: '2468 Commerce St, New Orleans, LA 70112',
    phone: '(504) 555-0606',
    hours: 'Mon-Fri: 6am-7pm, Sat: 9am-5pm',
    equipment_count: 185,
  },
  {
    id: 7,
    name: 'Huntsville, Alabama',
    company: 'Valley Equipment Rental',
    address: '1357 Factory Blvd, Huntsville, AL 35801',
    phone: '(256) 555-0707',
    hours: 'Mon-Fri: 7am-6pm, Sat: 8am-4pm',
    equipment_count: 155,
  },
]

export default function LocationsPage() {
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
          <h1 className="text-5xl md:text-6xl font-bold text-ink mb-4">Rental Locations</h1>
          <p className="text-xl text-muted max-w-2xl">Find Derental equipment centers near you - {LOCATIONS.length} locations across the USA</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LOCATIONS.map((location) => (
            <div key={location.id} className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-ink">{location.name}</h3>
                  <p className="text-peach font-semibold">{location.company}</p>
                </div>
                <MapPin className="text-peach flex-shrink-0" size={28} />
              </div>

              <div className="space-y-4 mb-6 pb-6 border-b border-cream-deep">
                {/* Address */}
                <div className="flex gap-3">
                  <Navigation size={18} className="text-peach flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-muted">Address</p>
                    <p className="text-ink">{location.address}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex gap-3">
                  <Phone size={18} className="text-peach flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-muted">Phone</p>
                    <a href={`tel:${location.phone}`} className="text-peach hover:text-peach-dark transition-colors">
                      {location.phone}
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-3">
                  <Clock size={18} className="text-peach flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-muted">Hours</p>
                    <p className="text-ink">{location.hours}</p>
                  </div>
                </div>
              </div>

              {/* Equipment Count */}
              <div className="bg-cream-deep rounded-lg p-3 mb-4">
                <p className="text-sm text-muted">Available Equipment</p>
                <p className="text-3xl font-bold text-ink">{location.equipment_count}+</p>
              </div>

              {/* Actions */}
              <button className="w-full bg-peach hover:bg-peach-dark text-white font-semibold py-2 rounded-lg transition-colors mb-2">
                Visit Location
              </button>
              <button className="w-full border-2 border-peach text-peach hover:bg-cream-deep font-semibold py-2 rounded-lg transition-colors">
                Call Now
              </button>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-20 bg-gradient-to-r from-peach to-peach-dark rounded-2xl p-8 md:p-12 text-white">
          <h2 className="text-3xl font-bold mb-6">Why Choose Derental?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-2">500+ Locations</h3>
              <p className="opacity-90">Convenient pickup and delivery options nationwide</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">24/7 Support</h3>
              <p className="opacity-90">Always available when you need emergency equipment</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">Competitive Pricing</h3>
              <p className="opacity-90">Best rates with flexible rental periods and discounts</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
