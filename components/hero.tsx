import { Button } from "@/components/ui/button"
import { ArrowRight, Star } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light leading-tight text-balance">
                Discover stories that
                <span className="block font-medium">transform minds</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                Curated collection of extraordinary books for readers who seek depth, beauty, and intellectual adventure
                in every page.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="group">
                Explore Collection
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button variant="outline" size="lg">
                Join Reading Club
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <div className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">50,000+</span> readers trust our curation
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] bg-card rounded-lg shadow-lg overflow-hidden">
                  <img src="/elegant-book-cover-classic-literature.jpg" alt="Featured Book" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-[3/4] bg-card rounded-lg shadow-lg overflow-hidden">
                  <img src="/modern-book-cover-contemporary-fiction.jpg" alt="Featured Book" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-[3/4] bg-card rounded-lg shadow-lg overflow-hidden">
                  <img src="/artistic-book-cover-poetry-collection.jpg" alt="Featured Book" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-[3/4] bg-card rounded-lg shadow-lg overflow-hidden">
                  <img src="/minimalist-book-cover-philosophy.jpg" alt="Featured Book" className="w-full h-full object-cover" />
                </div>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg">
              New Arrivals
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
