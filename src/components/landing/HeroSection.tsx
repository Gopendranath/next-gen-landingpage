import { Button } from "@/components/ui/button"
import { memo } from "react"
import { HeroBackground } from "./HeroBackground"
import { BrandMarquee } from "./BrandMarquee"
import { ScheduleCard } from "./ScheduleCard"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-18 md:py-24 lg:py-32 xl:py-40">
      <HeroBackground />
      <div className="relative mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)] lg:gap-16 xl:gap-20">
          <div className="fade-in-section mx-auto w-full max-w-2xl min-w-0 text-center lg:mx-0 lg:max-w-xl lg:text-left">
            <h1 className="mx-auto max-w-[12ch] text-[clamp(2.25rem,11vw,4.5rem)] leading-[1.05] font-bold text-foreground sm:max-w-[13ch] md:text-6xl xl:max-w-none xl:text-7xl">
              The better way to schedule your meetings
            </h1>
            <p className="mx-auto mt-5 max-w-[34ch] text-sm leading-7 text-muted-foreground sm:text-lg md:mt-6 md:max-w-xl md:text-xl lg:mx-0 lg:text-2xl xl:text-[1.75rem] xl:leading-11">
              Scheduling infrastructure for individuals, teams, and enterprises.
              The open source Calendly alternative.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-6">
              <Button className="rounded-full bg-foreground dark:bg-white text-sm dark:text-black hover:opacity-90 dark:hover:bg-gray-200 h-[52px] px-8 font-semibold transition-all !border-0 uppercase tracking-widest shadow-lg">
                Get started
              </Button>
              <Button variant="outline" className="rounded-full border border-border dark:border-white/20 bg-transparent text-sm text-foreground dark:text-white hover:bg-accent dark:hover:bg-white/5 h-[52px] px-8 font-semibold transition-all uppercase tracking-widest">
                Learn more
              </Button>
            </div>
            <BrandMarquee />
          </div>
          <div className="fade-in-section">
            <ScheduleCard />
          </div>
        </div>
      </div>
    </section>
  )
}

export default memo(HeroSection)
