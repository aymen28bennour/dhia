import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { SuppliersCarousel } from '@/components/suppliers-carousel'
import { CategoriesCircular } from '@/components/categories-circular'
import { SearchSection } from '@/components/search-section'
import { Footer } from '@/components/footer'
import { Chatbot } from '@/components/chatbot'

export default function Page() {
  return (
    <main className="min-h-screen bg-cream">
      <Header />
      <Hero />
      <SuppliersCarousel />
      <CategoriesCircular />
      <SearchSection />
      <Footer />
      <Chatbot />
    </main>
  )
}
