'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { ArrowLeft, Calendar, Clock, Phone, Mail, User } from 'lucide-react'

export default function DemoPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    date: '',
    time: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', phone: '', company: '', date: '', time: '', message: '' })
  }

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
          <h1 className="text-5xl md:text-6xl font-bold text-ink mb-4">Book a Demo</h1>
          <p className="text-xl text-muted max-w-2xl">Schedule a personalized demo with our equipment specialists</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-ink mb-6">Schedule Your Demo</h2>

            {submitted && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-green-800 font-semibold">Demo request submitted successfully!</p>
                <p className="text-green-700 text-sm">We will contact you soon to confirm your appointment.</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-cream-deep rounded-lg focus:outline-none focus:border-peach transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-cream-deep rounded-lg focus:outline-none focus:border-peach transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-cream-deep rounded-lg focus:outline-none focus:border-peach transition-colors"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Company</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-cream-deep rounded-lg focus:outline-none focus:border-peach transition-colors"
                  placeholder="Your Company"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">Preferred Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-cream-deep rounded-lg focus:outline-none focus:border-peach transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-ink mb-2">Preferred Time *</label>
                  <input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-cream-deep rounded-lg focus:outline-none focus:border-peach transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-ink mb-2">Additional Details</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-cream-deep rounded-lg focus:outline-none focus:border-peach transition-colors"
                  placeholder="Tell us about your project and equipment needs..."
                  rows={4}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-peach hover:bg-peach-dark text-white font-bold py-3 rounded-lg transition-colors mt-6"
              >
                Schedule Demo
              </button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div className="bg-peach rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">What to Expect</h3>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <span className="text-2xl">✓</span>
                  <span>One-on-one consultation with our specialist</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-2xl">✓</span>
                  <span>Live demonstration of equipment functionality</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-2xl">✓</span>
                  <span>Q&A session about your specific needs</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-2xl">✓</span>
                  <span>Custom rental quote and pricing options</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-2xl">✓</span>
                  <span>On-site delivery support discussion</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg space-y-6">
              <h3 className="text-2xl font-bold text-ink">Contact Information</h3>

              <div className="flex gap-4">
                <Phone className="text-peach flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-ink">Phone</p>
                  <p className="text-muted">(555) 123-4567</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Mail className="text-peach flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-ink">Email</p>
                  <p className="text-muted">demo@derental.com</p>
                </div>
              </div>

              <div className="flex gap-4">
                <Clock className="text-peach flex-shrink-0 mt-1" size={24} />
                <div>
                  <p className="font-semibold text-ink">Hours</p>
                  <p className="text-muted">Monday - Friday: 8am - 6pm</p>
                  <p className="text-muted">Saturday: 9am - 4pm</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
