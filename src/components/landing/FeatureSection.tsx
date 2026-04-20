import { memo } from "react"
import { CalendarIcon } from "@/components/icons/FeatureIcons"

function FeatureSection() {
  return (
    <section className="bg-background px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="fade-in-section mb-16 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-muted px-4 py-1.5 text-sm font-medium text-primary">
            ✦ Features
          </span>
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            Everything you need to schedule better
          </h2>
        </div>

        <div className="bento-grid">
          {/* Smart Availability */}
          <div className="fade-in-section group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-sm transition-all hover:shadow-xl hover:border-primary/30 lg:col-span-1 lg:row-span-1">
            <div className="relative z-10 space-y-3">
              <div className="flex items-center justify-between rounded-xl bg-muted p-3 transition-transform group-hover:translate-x-1 duration-300">
                <span className="text-xs text-muted-foreground">Mon - Fri</span>
                <span className="text-xs font-medium text-primary">9:00 AM - 5:00 PM</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-primary/20 bg-primary/5 p-3 transition-transform group-hover:translate-x-2 duration-500">
                <span className="text-xs text-muted-foreground">Lunch Break</span>
                <span className="text-xs font-medium text-primary">Blocked</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-muted p-3 opacity-50 transition-transform group-hover:translate-x-3 duration-700">
                <span className="text-xs text-muted-foreground">Weekends</span>
                <span className="text-xs font-medium text-muted-foreground">Unavailable</span>
              </div>
            </div>
            
            {/* Background Illustration for Smart Availability */}
            <div className="absolute -right-8 top-0 -z-0 h-32 w-32 rounded-full bg-primary/5 blur-2xl group-hover:bg-primary/10 transition-colors duration-500" />
            <div className="absolute -left-4 bottom-12 -z-0 h-24 w-24 rounded-full bg-emerald-500/5 blur-2xl group-hover:bg-emerald-500/10 transition-colors duration-500" />
            
            <div className="mt-8 transform transition-transform group-hover:translate-y-[-4px] duration-300">
              <h3 className="text-xl font-bold text-foreground">Smart availability</h3>
              <p className="mt-2 text-sm text-muted-foreground">Set your working hours and buffer times automatically.</p>
            </div>
          </div>

          {/* Calendar Sync */}
          <div className="fade-in-section group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-sm transition-all hover:shadow-xl hover:border-primary/30 lg:col-span-1 lg:row-span-1">
            <div className="relative flex h-32 items-center justify-center">
              {/* Main Calendar Icon */}
              <div className="animate-float relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary shadow-[0_20px_50px_-12px_rgba(var(--primary),0.3)] group-hover:scale-110 transition-transform duration-500">
                <CalendarIcon className="h-10 w-10 text-primary-foreground" />
                {/* Shimmer effect */}
                <div className="absolute inset-0 overflow-hidden rounded-2xl">
                  <div className="animate-shimmer absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </div>
              </div>
              
              {/* Supporting Sync Icons (filling the dead space) */}
              <div className="absolute inset-0 z-0">
                <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/20 animate-spin-slow group-hover:border-primary/40 transition-colors" />
                <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-primary/10 animate-spin-slow-reverse group-hover:border-primary/30 transition-colors" />
                
                {/* Floating mini-icons */}
                <div className="absolute left-4 top-4 h-8 w-8 animate-bounce-subtle rounded-lg bg-orange-500/10 p-1.5 text-orange-500 ring-1 ring-orange-500/20 group-hover:scale-125 transition-transform">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 2v20M2 12h20" />
                  </svg>
                </div>
                <div className="absolute right-6 top-8 h-7 w-7 animate-float rounded-lg bg-blue-500/10 p-1.5 text-blue-500 ring-1 ring-blue-500/20 group-hover:scale-125 transition-transform" style={{ animationDelay: '-1.5s' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 8v4l3 3" />
                  </svg>
                </div>
                <div className="absolute bottom-6 left-10 h-7 w-7 animate-float rounded-lg bg-emerald-500/10 p-1.5 text-emerald-500 ring-1 ring-emerald-500/20 group-hover:scale-125 transition-transform" style={{ animationDelay: '-3s' }}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="mt-8 transform transition-transform group-hover:translate-y-[-4px] duration-300">
              <h3 className="text-xl font-bold text-foreground">Real-time sync</h3>
              <p className="mt-2 text-sm text-muted-foreground">Connect all your calendars to avoid double bookings.</p>
            </div>
          </div>

          {/* Team Workflows */}
          <div className="fade-in-section group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-sm transition-all hover:shadow-xl hover:border-emerald-500/30 lg:col-span-1 lg:row-span-2">
            <div className="relative h-full min-h-[300px] w-full rounded-xl bg-muted/50 p-4 transition-colors group-hover:bg-muted/80">
              {/* Subtle grid pattern for supporting the space */}
              <div className="absolute inset-0 z-0 opacity-10 [background-image:linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] [background-size:20px_20px]" />
              
              <div className="relative z-10 space-y-4">
                <div className="rounded-lg bg-background p-3 shadow-sm border border-border/50 transition-all group-hover:shadow-md duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-bold">Sales Demo</span>
                  </div>
                  <svg className="w-full h-10 overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
                    <path
                      d="M0,35 Q10,30 20,28 T40,20 T60,15 T80,8 T100,5"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="text-emerald-500"
                      style={{ opacity: 0.3 }}
                    />
                    <path
                      d="M0,35 Q10,30 20,28 T40,20 T60,15 T80,8 T100,5"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="3"
                      strokeLinecap="round"
                      className="animate-draw-line"
                      style={{ strokeDasharray: 150, strokeDashoffset: 150 }}
                    />
                  </svg>
                </div>
                <div className="rounded-lg bg-background p-3 shadow-sm border border-border/50 transition-all group-hover:shadow-md duration-500">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-2 w-2 rounded-full bg-blue-500" />
                    <span className="text-[10px] font-bold">Design Review</span>
                  </div>
                  <svg className="w-full h-10 overflow-visible" viewBox="0 0 100 40" preserveAspectRatio="none">
                    <path
                      d="M0,35 Q15,32 30,25 T50,20 T70,12 T100,8"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      style={{ opacity: 0.3 }}
                    />
                    <path
                      d="M0,35 Q15,32 30,25 T50,20 T70,12 T100,8"
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="3"
                      strokeLinecap="round"
                      className="animate-draw-line-slow"
                      style={{ strokeDasharray: 130, strokeDashoffset: 130 }}
                    />
                  </svg>
                </div>
              </div>
              {/* Floating Bookings */}
              <div className="animate-cursor absolute right-4 bottom-20 z-20 flex items-center gap-2 rounded-full bg-primary px-3 py-1.5 text-[10px] text-primary-foreground shadow-lg group-hover:scale-110 transition-transform">
                <CalendarIcon className="h-3 w-3" /> New Booking
              </div>
            </div>
            <div className="mt-8 transform transition-transform group-hover:translate-y-[-4px] duration-300">
              <h3 className="text-xl font-bold text-foreground">Team workflows</h3>
              <p className="mt-2 text-sm text-muted-foreground">Route meetings to the right person automatically.</p>
            </div>
          </div>

          {/* User Experience */}
          <div className="fade-in-section group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-sm transition-all hover:shadow-xl hover:border-primary/30 lg:col-span-2 lg:row-span-1">
            {/* Background Decorative Element */}
            <div className="absolute -bottom-12 -right-12 -z-0 h-48 w-48 rounded-full bg-primary/5 blur-3xl transition-all group-hover:scale-125 group-hover:bg-primary/10 duration-700" />
            
            <div className="relative z-10 flex flex-wrap gap-4">
              {[
                { name: "Global Teams", icon: "🌍", text: "Localized booking pages in 40+ languages." },
                { name: "Custom Branding", icon: "🎨", text: "Your brand, your colors, your domain." },
                { name: "Payments", icon: "💳", text: "Accept payments before confirming bookings." }
              ].map((item, i) => (
                <div key={i} className="animate-pulse-soft flex-1 min-w-[200px] rounded-xl border border-border bg-background p-4 shadow-sm hover:scale-105 hover:border-primary/50 transition-all duration-300" style={{ animationDelay: `${i * 1}s` }}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg transition-transform group-hover:scale-110 duration-300">{item.icon}</span>
                    <p className="text-xs font-bold text-foreground">{item.name}</p>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{item.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 transform transition-transform group-hover:translate-y-[-4px] duration-300">
              <h3 className="text-xl font-bold text-foreground">Built for everyone</h3>
              <p className="mt-2 text-sm text-muted-foreground">From individual freelancers to large enterprise teams.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default memo(FeatureSection)