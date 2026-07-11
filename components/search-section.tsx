import { Search } from 'lucide-react'

export function SearchSection() {
  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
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

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-3">
            Looking for a tool or equipment?
          </h2>
          <p className="text-lg text-muted mb-2">
            Find the right equipment in seconds and rent it hassle-free
          </p>
          <p className="text-peach font-semibold">
            Join 4000+ construction companies renting smarter
          </p>
        </div>

        {/* Search Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 md:p-8">
          <div className="grid md:grid-cols-4 gap-4">
            {/* Equipment Name */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-ink">
                Equipment Name
              </label>
              <select className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-cream text-ink text-sm outline-none focus:border-peach focus:ring-2 focus:ring-peach/10 transition-all">
                <option>Select Equipment</option>
              </select>
            </div>

            {/* City */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-ink">
                City
              </label>
              <input
                type="text"
                placeholder="Select your location"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-cream text-ink text-sm outline-none focus:border-peach focus:ring-2 focus:ring-peach/10 transition-all"
              />
            </div>

            {/* From Date */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-ink">From</label>
              <div className="flex items-center gap-2">
                <input
                  type="date"
                  defaultValue="2026-07-10"
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-200 bg-cream text-ink text-sm outline-none focus:border-peach focus:ring-2 focus:ring-peach/10 transition-all"
                />
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold">
                  ✓
                </div>
              </div>
            </div>

            {/* To Date */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-ink">To</label>
              <div className="flex items-center gap-2">
                <input
                  type="date"
                  defaultValue="2026-07-17"
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-200 bg-cream text-ink text-sm outline-none focus:border-peach focus:ring-2 focus:ring-peach/10 transition-all"
                />
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold">
                  ✓
                </div>
              </div>
            </div>
          </div>

          {/* Search Button */}
          <div className="mt-6 flex justify-end">
            <button className="px-6 py-3 bg-peach text-white font-semibold rounded-lg hover:bg-peach-dark transition-colors flex items-center gap-2">
              <Search size={20} />
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
