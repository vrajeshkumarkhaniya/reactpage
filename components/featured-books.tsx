import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Star, Heart, ShoppingCart } from "lucide-react"

const featuredBooks = [
  {
    id: 1,
    title: "The Architecture of Memory",
    author: "Elena Vasquez",
    price: "$24.99",
    rating: 4.8,
    reviews: 342,
    category: "Literary Fiction",
    image: "/elegant-book-cover-architecture-memory.jpg",
  },
  {
    id: 2,
    title: "Digital Minimalism",
    author: "Cal Newport",
    price: "$19.99",
    rating: 4.6,
    reviews: 1205,
    category: "Self-Help",
    image: "/clean-book-cover-digital-minimalism.jpg",
  },
  {
    id: 3,
    title: "The Quantum Garden",
    author: "Marcus Chen",
    price: "$27.99",
    rating: 4.9,
    reviews: 89,
    category: "Science Fiction",
    image: "/futuristic-book-cover-quantum-physics.jpg",
  },
  {
    id: 4,
    title: "Whispers of the Ancient",
    author: "Amara Okafor",
    price: "$22.99",
    rating: 4.7,
    reviews: 567,
    category: "Historical Fiction",
    image: "/ancient-book-cover-historical-fiction.jpg",
  },
]

export function FeaturedBooks() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-balance">
            Curated for the
            <span className="block font-medium">discerning reader</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Each book in our collection is carefully selected for its literary merit, innovative thinking, and
            transformative potential.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredBooks.map((book) => (
            <Card
              key={book.id}
              className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={book.image || "/placeholder.svg"}
                  alt={book.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-6 space-y-4">
                <div className="space-y-2">
                  <div className="text-xs font-medium text-accent uppercase tracking-wide">{book.category}</div>
                  <h3 className="font-semibold text-lg leading-tight text-balance">{book.title}</h3>
                  <p className="text-muted-foreground text-sm">by {book.author}</p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-accent text-accent" />
                    <span className="text-sm font-medium">{book.rating}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">({book.reviews} reviews)</span>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-lg font-semibold">{book.price}</span>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button size="sm" className="gap-2">
                      <ShoppingCart className="h-4 w-4" />
                      Add
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            View All Books
          </Button>
        </div>
      </div>
    </section>
  )
}
