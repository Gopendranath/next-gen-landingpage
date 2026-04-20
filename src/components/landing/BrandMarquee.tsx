import { brands } from "@/data/brands"

export function BrandMarquee() {
  return (
    <div className="mt-10 sm:mt-12">
      <p className="mb-5 text-sm font-medium text-muted-foreground sm:mb-6">
        Trusted by world-class teams
      </p>
      <div className="marquee-mask group relative -mx-2 flex overflow-hidden px-2 sm:mx-0 sm:px-0">
        <div className="animate-marquee flex w-fit items-center gap-6 pr-8 whitespace-nowrap group-hover:[animation-play-state:paused] sm:gap-8 sm:pr-12 md:gap-12">
          {brands.map((brand, i) => (
            <div
              key={i}
              className="flex shrink-0 items-center gap-2 grayscale transition-all hover:grayscale-0"
            >
              <span className="scale-90 sm:scale-100">
                {brand.icon}
              </span>
              <span className="text-xs font-semibold text-muted-foreground/70 sm:text-sm">
                {brand.name}
              </span>
            </div>
          ))}
          {brands.map((brand, i) => (
            <div
              key={`dup-${i}`}
              className="flex shrink-0 items-center gap-2 grayscale transition-all hover:grayscale-0"
            >
              <span className="scale-90 sm:scale-100">
                {brand.icon}
              </span>
              <span className="text-xs font-semibold text-muted-foreground/70 sm:text-sm">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
