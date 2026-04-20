import { ArrowRight, RefreshCw } from 'lucide-react'
import { memo } from "react"

function FinalCTASection() {
  return (
    <div className="bg-background flex items-center justify-center p-4 sm:p-8 py-12 sm:py-16 font-sans overflow-hidden relative">
      
      <div className="absolute inset-0 accent-glow pointer-events-none text-stone-200 z-0"></div>

      {/* Decorative full-screen background lines to match the image's grid aesthetic */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center opacity-30">
        <div className="w-full max-w-6xl h-[600px] relative">
           <div className="absolute top-0 left-[-50vw] right-[-50vw] border-t border-border"></div>
           <div className="absolute bottom-0 left-[-50vw] right-[-50vw] border-b border-border"></div>
           <div className="absolute top-[-50vh] bottom-[-50vh] left-0 border-l border-border"></div>
           <div className="absolute top-[-50vh] bottom-[-50vh] right-0 border-r border-border"></div>
           
           {/* Inner vertical dividing line extending vertically */}
           <div className="hidden lg:block absolute top-[-50vh] bottom-[-50vh] right-[340px] border-l border-border"></div>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto h-auto flex items-center justify-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_340px] border border-border bg-background/60 backdrop-blur-sm fade-in-section">
          
          {/* Left Column (CTA) */}
          <div className="p-8 sm:p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-center">
            
            <h2 className="text-5xl sm:text-6xl text-foreground font-light tracking-tight leading-snug lg:leading-tight">
              Schedule meetings with the <span className="italic text-muted-foreground">speed of light</span>
            </h2>
            
            <h2 className="mt-8 text-xl sm:text-2xl text-muted-foreground font-light leading-relaxed">
              Get world-class scheduling that works
              with your entire team seamlessly.
            </h2>

            <div className="mt-12 flex flex-wrap items-center gap-6">
              <button className="flex items-center justify-center gap-3 px-10 py-4 bg-primary hover:bg-primary/80 text-primary-foreground font-bold rounded-none transition-colors duration-300 text-xs uppercase tracking-[0.2em]">
                <span>Get started free</span>
                <ArrowRight className="w-4 h-4 ml-1 opacity-70" />
              </button>
              
              <button className="flex items-center justify-center gap-3 px-10 py-4 bg-transparent border border-border text-muted-foreground font-bold rounded-none hover:bg-card transition-colors duration-300 text-xs uppercase tracking-[0.2em] shadow-sm">
                <span>Book a demo</span>
                <RefreshCw className="w-3.5 h-3.5 text-muted-foreground ml-1" />
              </button>
            </div>

          </div>

          {/* Right Column (Testimonial) */}
          <div className="p-8 sm:p-12 lg:px-10 lg:py-16 flex flex-col justify-center bg-card/40">
            <blockquote className="text-muted-foreground/90 font-light leading-relaxed text-[15px]">
              "ScheduleCal.com has completely transformed how our team manages meetings. 
              We've saved hours every week. The scheduling flows are intuitive and 
              the automation features are a game-changer."
            </blockquote>
            
            <div className="mt-10 pt-8 border-t border-border/50">
              <div className="text-foreground font-bold text-[10px] uppercase tracking-[0.3em]">Sarah Johnson</div>
              <div className="text-muted-foreground text-[10px] uppercase tracking-[0.2em] mt-2 font-semibold">Operations Manager, TechCorp</div>
            </div>
          </div>
          
        </div>
      </div>
      
    </div>
  )
}

export default memo(FinalCTASection)