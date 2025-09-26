import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { FeaturedBooks } from "@/components/featured-books"
import { BookCategories } from "@/components/book-categories"
import { Newsletter } from "@/components/newsletter"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <FeaturedBooks />
      <BookCategories />
      <Newsletter />
      <Footer />
    </main>
  )
}
