import { memo } from "react"
import { moreFeatures } from "@/data/features"

function MoreFeaturesSection() {
  return (
    <section className="relative overflow-hidden bg-background px-6 py-24">
      {/* Background decorative elements */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-chart-2/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="fade-in-section text-center">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Powerful Features
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            ...and so much more!
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Everything you need to run your scheduling like a pro
          </p>
        </div>

        <div className="mt-16 grid gap-0 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {moreFeatures.map((feature, i) => (
            <div
              key={i}
              className="group fade-in-section relative overflow-hidden border border-border/50 bg-card p-6 transition-all duration-300 ease-out hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              {/* Grid pattern background */}
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                  backgroundSize: '20px 20px'
                }}
              />

              {/* Gradient background on hover */}
              <div
                className={`absolute inset-0 bg-linear-to-br ${feature.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
              />

              <div className="relative">
                {/* Title */}
                <h3 className="mb-2 text-lg font-semibold text-card-foreground transition-colors group-hover:text-foreground">
                  {feature.title}
                </h3>

                {/* Description - the "purpose" */}
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default memo(MoreFeaturesSection)