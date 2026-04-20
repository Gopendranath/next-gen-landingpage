import { memo }
from "react"

function AllPurposeSection() {
  return (
    <section className="relative overflow-hidden px-6 py-24">
      {/* Background Decorative Elements */}
      <div className="absolute left-1/2 top-1/2 -z-10 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]" />
      
      <div className="mx-auto max-w-7xl">
        <div className="fade-in-section mb-20 flex flex-col items-center text-center">
          <div className="mb-6 flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-bold tracking-wider text-primary uppercase">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            The Next Generation
          </div>
          <h2 className="max-w-3xl text-4xl font-extrabold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Smarter scheduling for <span className="bg-gradient-to-r from-primary to-emerald-500 bg-clip-text text-transparent">ambitious teams.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            We've reimagined scheduling from the ground up. No more complex setups—just fluid, intelligent workflows that adapt to you.
          </p>
        </div>

        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left Column: Interactive Visuals */}
          <div className="fade-in-section relative flex flex-col gap-8">
            {/* Intelligent Limits Card */}
            <div className="group relative z-20 w-full max-w-md self-start rounded-3xl border border-border/50 bg-card/40 p-1 backdrop-blur-2xl transition-all hover:border-indigo-500/50 hover:shadow-[0_20px_50px_-15px_rgba(99,102,241,0.2)]">
              <div className="rounded-[22px] bg-background/60 p-6">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M12 2v20M2 12h20" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-foreground">Daily Meeting Limit</h4>
                      <p className="text-[11px] text-muted-foreground">Burnout protection active</p>
                    </div>
                  </div>
                  <div className="flex h-7 w-14 items-center justify-center rounded-full bg-indigo-500/10 text-[11px] font-bold text-indigo-500">3 / 5</div>
                </div>
                <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-muted/50">
                  <div className="absolute left-0 top-0 h-full w-3/5 bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-700 group-hover:w-[75%]" />
                </div>
              </div>
            </div>

            {/* Dynamic Branding Card */}
            <div className="group relative z-10 w-full max-w-md translate-x-4 self-end rounded-3xl border border-border/50 bg-card/40 p-1 backdrop-blur-2xl transition-all hover:border-rose-500/50 hover:shadow-[0_20px_50px_-15px_rgba(244,63,94,0.2)] md:translate-x-12">
              <div className="rounded-[22px] bg-background/60 p-6">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 animate-spin-slow rounded-2xl bg-gradient-to-br from-rose-500 to-orange-500 p-0.5">
                    <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-background">
                      <div className="h-4 w-4 rounded-full bg-rose-500" />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground">Custom Identity</h4>
                    <p className="text-[11px] text-muted-foreground">schedulecal.com/yourbrand</p>
                  </div>
                </div>
                <div className="mt-6 flex gap-2.5">
                  {[
                    { color: "bg-rose-500", label: "Primary" },
                    { color: "bg-orange-500", label: "Accent" },
                    { color: "bg-emerald-500", label: "Success" },
                    { color: "bg-blue-500", label: "Links" }
                  ].map((item, i) => (
                    <div key={i} className="group/color flex-1 rounded-xl bg-muted/40 p-2 transition-all hover:bg-rose-500/10 hover:ring-1 hover:ring-rose-500/20 cursor-pointer">
                      <div className={`h-5 w-full rounded-lg ${item.color} mb-1 shadow-sm`} />
                      <p className="text-[9px] text-center text-muted-foreground group-hover/color:text-foreground">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Abstract Decorative Lines */}
            <div className="absolute -left-16 -top-16 -z-10 h-64 w-64 rounded-full bg-indigo-500/5 blur-[80px]" />
            <div className="absolute -bottom-16 -right-16 -z-10 h-64 w-64 rounded-full bg-rose-500/5 blur-[80px]" />
          </div>

          {/* Right Column: Content */}
          <div className="fade-in-section space-y-10 lg:pl-10">
            <div className="space-y-5">
              <h3 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">Fluid workflows that feel like magic.</h3>
              <p className="text-lg leading-relaxed text-muted-foreground">
                We've eliminated the friction of traditional scheduling tools. Our engine learns your preferences and optimizes your calendar automatically.
              </p>
            </div>

            <div className="grid gap-10 sm:grid-cols-2">
              <div className="group space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-amber-500 transition-transform group-hover:scale-110">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </div>
                <h4 className="text-lg font-bold">Intelligent Buffers</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">Automatically add prep time and travel gaps between meetings.</p>
              </div>
              <div className="group space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-emerald-500 transition-transform group-hover:scale-110">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h4 className="text-lg font-bold">Team Routing</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">Round-robin and collective scheduling that actually works.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default memo(AllPurposeSection)