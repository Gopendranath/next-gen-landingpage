import { memo } from "react"
import { testimonials } from "@/data/testimonials"

function TestimonialsSection() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="fade-in-section text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-muted px-4 py-1.5 text-sm font-medium text-primary">
            Testimonials
          </span>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            Don't just take our word for it
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <div key={i} className="fade-in-section rounded-2xl border border-border bg-card p-6 shadow-sm">
              <p className="text-lg text-card-foreground">"{testimonial.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-medium text-card-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default memo(TestimonialsSection)