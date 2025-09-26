import { Card } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

const categories = [
  {
    name: "Literary Fiction",
    count: "2,340 books",
    description: "Stories that illuminate the human condition",
    image: "/literary-fiction-books-stack.jpg",
  },
  {
    name: "Philosophy & Ethics",
    count: "890 books",
    description: "Timeless wisdom for modern minds",
    image: "/philosophy-books-ancient-wisdom.jpg",
  },
  {
    name: "Science & Nature",
    count: "1,560 books",
    description: "Exploring the wonders of our universe",
    image: "/science-nature-books-cosmos.jpg",
  },
  {
    name: "Art & Design",
    count: "720 books",
    description: "Visual inspiration and creative process",
    image: "/art-design-books-creative.jpg",
  },
  {
    name: "Biography & Memoir",
    count: "1,120 books",
    description: "Extraordinary lives, extraordinary stories",
    image: "/biography-memoir-books-life-stories.jpg",
  },
  {
    name: "Poetry & Essays",
    count: "650 books",
    description: "Language as art, thoughts as beauty",
    image: "/poetry-essays-books-literary-art.jpg",
  },
]

export function BookCategories() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-serif font-light text-balance">
            Explore by
            <span className="block font-medium">passion</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Whether you seek intellectual challenge, creative inspiration, or pure literary pleasure, find your perfect
            match in our thoughtfully organized collections.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <Card
              key={index}
              className="group cursor-pointer overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={category.image || "/placeholder.svg"}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-lg">{category.name}</h3>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">{category.description}</p>

                <div className="text-xs font-medium text-accent">{category.count}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
