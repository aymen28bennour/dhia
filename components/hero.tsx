import Image from 'next/image'
import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-24 pb-20 md:pt-40 md:pb-32">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-cream to-cream-deep"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Pill Tags */}
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full border border-peach text-peach text-xs font-medium">
                Testimonials
              </span>
              <span className="px-3 py-1 rounded-full border border-peach text-peach text-xs font-medium">
                Blog
              </span>
              <span className="px-3 py-1 rounded-full border border-peach text-peach text-xs font-medium">
                Podcast
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl font-extrabold text-navy leading-tight text-pretty">
              Rent Faster,<br />Build Smarter.
            </h1>

            {/* Description */}
            <p className="text-lg text-ink leading-relaxed max-w-xl">
              No more dead ends or phone tag. With Derental, you find, compare, and rent from trusted local and regional suppliers — all in one place.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/demo" className="px-6 py-3 bg-peach text-white font-semibold rounded-lg hover:bg-peach-dark transition-colors flex items-center justify-center gap-2">
                Book a demo »
              </Link>
              <Link href="/locations" className="px-6 py-3 bg-navy text-white font-semibold rounded-lg hover:bg-navy-light transition-colors text-center">
                Explore our +500 locations
              </Link>
            </div>
          </div>

          {/* Right Column - Tractor Image */}
          <div className="relative h-80 md:h-96 flex items-center justify-center">
            <div className="absolute inset-0 bg-black/5 rounded-2xl blur-2xl -z-10"></div>
            <Image
              src="/logo/home page tractor.png"
              alt="Yellow bulldozer construction equipment"
              width={400}
              height={300}
              className="drop-shadow-2xl object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
