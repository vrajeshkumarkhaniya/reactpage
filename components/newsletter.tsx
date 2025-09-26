import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function Newsletter() {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="max-w-4xl mx-auto bg-primary-foreground/5 border-primary-foreground/20 backdrop-blur">
          <div className="p-8 lg:p-12 text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-serif font-light text-balance">
                Join our community of
                <span className="block font-medium">thoughtful readers</span>
              </h2>
              <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed">
                Receive weekly recommendations, exclusive author interviews, and early access to limited editions. No
                spam, just pure literary goodness.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary-foreground/50"
              />
              <Button variant="secondary" size="lg" className="whitespace-nowrap">
                Subscribe
              </Button>
            </div>

            <div className="flex items-center justify-center gap-8 text-sm text-primary-foreground/60">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-accent rounded-full"></div>
                <span>Weekly curation</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-accent rounded-full"></div>
                <span>Exclusive content</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 bg-accent rounded-full"></div>
                <span>Unsubscribe anytime</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
