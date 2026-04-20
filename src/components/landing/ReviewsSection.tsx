import { memo } from "react"
import { Quote } from "lucide-react"
import { reviews } from "@/data/reviews"

function ReviewsSection() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-border">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="fade-in-section group relative flex flex-col justify-between border-r border-b border-border bg-card p-6 transition-colors duration-500 hover:bg-muted/40"
            >
              <div className="relative z-10 flex-grow">
                <Quote className="h-5 w-5 text-muted-foreground/20 mb-4 transition-colors duration-500 group-hover:text-primary/30" fill="currentColor" />
                <p className="text-sm leading-relaxed text-card-foreground mb-8">
                  "{review.text}"
                </p>
              </div>

              <div className="relative z-10 flex items-center gap-3 mt-auto border-t border-border pt-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center border border-border bg-muted text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  {review.initials}
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {review.name}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5">{review.handle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default memo(ReviewsSection)