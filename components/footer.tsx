'use client'

import { useState } from 'react'
import { Mail, Phone, MessageSquare, Share2, Send, Heart } from 'lucide-react'

export function Footer() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <footer id="contactUS" className="bg-navy text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold">De</span>
              <div className="w-5 h-5 bg-peach rounded-md"></div>
              <span className="text-2xl font-bold">rental</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Find, compare, and rent construction equipment from trusted local suppliers in seconds.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 pt-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-navy-light hover:bg-peach text-white flex items-center justify-center transition-colors"
                title="LinkedIn"
              >
                <Share2 size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-navy-light hover:bg-peach text-white flex items-center justify-center transition-colors"
                title="Twitter"
              >
                <Send size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-navy-light hover:bg-peach text-white flex items-center justify-center transition-colors"
                title="Socials"
              >
                <Heart size={18} />
              </a>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-bold mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-peach transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-peach transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-peach transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-peach transition-colors">
                  Press
                </a>
              </li>
            </ul>
          </div>

          {/* Categories Links */}
          <div>
            <h3 className="font-bold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#categories" className="hover:text-peach transition-colors">
                  All Equipment
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-peach transition-colors">
                  For Suppliers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-peach transition-colors">
                  For Contractors
                </a>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="font-bold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-peach transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-peach transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-peach transition-colors">
                  Safety Guidelines
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-peach transition-colors">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className="font-bold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-peach transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-peach transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-peach transition-colors">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Form */}
        <div className="border-t border-navy-light pt-12 mb-12">
          <h3 className="text-2xl font-bold mb-8">Get in Touch</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex gap-4">
                <Mail className="text-peach flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold mb-1">Email</p>
                  <p className="text-gray-400 text-sm">support@derental.com</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="text-peach flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold mb-1">Phone</p>
                  <p className="text-gray-400 text-sm">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex gap-4">
                <MessageSquare className="text-peach flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold mb-1">Chat</p>
                  <p className="text-gray-400 text-sm">Available 24/7</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-lg bg-navy-light text-white text-sm outline-none focus:ring-2 focus:ring-peach transition-all"
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-lg bg-navy-light text-white text-sm outline-none focus:ring-2 focus:ring-peach transition-all"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-lg bg-navy-light text-white text-sm outline-none focus:ring-2 focus:ring-peach transition-all"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded-lg bg-navy-light text-white text-sm outline-none focus:ring-2 focus:ring-peach transition-all resize-none"
                  placeholder="Your message..."
                  rows={4}
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full px-4 py-3 bg-peach text-navy font-semibold rounded-lg hover:bg-peach-dark transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-navy-light pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>&copy; 2026 Derental. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-peach transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-peach transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-peach transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
