import { memo } from "react"
import { useTheme } from "@/components/theme-provider"
import { footerColumns } from "@/data/footer"

function Footer() {
  const { theme, setTheme } = useTheme()

  return (
    <footer className="relative bg-background pt-24 pb-0 overflow-hidden border-t border-border">
      
      <div className="max-w-[1400px] mx-auto w-full px-8 md:px-16 lg:px-24 xl:px-32 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 mb-20 lg:mb-32">
          
          {/* Links Columns (Left side, 7 spans) */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-8">
            
            {footerColumns.map((column, i) => (
              <div key={i} className="flex flex-col gap-8">
                <h3 className="text-xs uppercase tracking-[0.4em] text-muted-foreground/60 font-bold">{column.title}</h3>
                <ul className="flex flex-col gap-4 text-sm text-muted-foreground">
                  {column.links.map((link, j) => (
                    <li key={j}>
                      <a href="#" className="hover:text-foreground transition-colors duration-300 flex items-center w-max">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter Section (Right side, 5 spans) */}
          <div className="lg:col-span-5 flex flex-col justify-between mt-12 lg:mt-0 lg:pl-16 pt-12 lg:pt-0 border-t border-border lg:border-t-0">
            <div className="mb-12">
              <p className="text-xl text-foreground/80 leading-relaxed font-light mb-2">
                ScheduleCal.com
              </p>
              <p className="text-sm text-muted-foreground">
                Scheduling infrastructure for the modern world.
              </p>
            </div>

            {/* Theme Switcher */}
            <div className="flex flex-col mb-8">
              <div className="text-xs uppercase tracking-[0.4em] text-muted-foreground/60 mb-4 font-bold">Theme</div>
              <div className="flex gap-2">
                {["light", "dark", "system"].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTheme(t as any)}
                    className={`px-3 py-1.5 rounded-lg text-xs uppercase tracking-widest font-bold transition-all duration-200 ${
                      theme === t
                        ? "bg-amber-500/80 text-black"
                        : "bg-muted text-muted-foreground hover:bg-accent hover:text-foreground"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex flex-col mb-4">
              <div className="text-xs uppercase tracking-[0.4em] text-muted-foreground/60 mb-6 font-bold">Join Our Community</div>
              <form className="flex border-b border-border pb-3 w-full items-center justify-between group" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="bg-transparent text-sm outline-none w-full text-muted-foreground placeholder-muted-foreground/50 focus:text-foreground"
                  required
                />
                <button 
                  type="submit"
                  className="text-muted-foreground group-focus-within:text-amber-500 hover:text-amber-500 transition-colors flex items-center uppercase tracking-widest text-xs font-bold gap-3 ml-4 whitespace-nowrap"
                >
                  <span className="hidden sm:block text-[10px]">Subscribe</span>
                  <span className="text-lg leading-none">&rarr;</span>
                </button>
              </form>
            </div>
          </div>
          
        </div>
        
        <div className="border-t border-border pt-8 mt-4 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60 gap-8">
           <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center text-center">
             <p>&copy; {new Date().getFullYear()} ScheduleCal.com.</p>
             <p className="hidden md:block">|</p>
             <p>Privacy Policy / Terms of Service</p>
           </div>
           <div className="flex space-x-8 text-[10px] uppercase tracking-[0.3em] font-bold">
              <a href="#" className="text-muted-foreground/60 hover:text-amber-500 transition-colors duration-300">Twitter</a>
              <a href="#" className="text-muted-foreground/60 hover:text-amber-500 transition-colors duration-300">GitHub</a>
              <a href="#" className="text-muted-foreground/60 hover:text-amber-500 transition-colors duration-300">LinkedIn</a>
           </div>
        </div>
      </div>

      {/* Massive Aesthetic Text */}
      <div className="w-full flex justify-center relative select-none pointer-events-auto mt-20 md:mt-24 pb-4 overflow-hidden group">
         <h1 
           className="text-[10vw] leading-[0.75] font-black tracking-tighter opacity-90 text-foreground/10 w-full text-center whitespace-nowrap m-0 p-0 block transition-all duration-300 group-hover:opacity-100 group-hover:text-amber-500 group-hover:shadow-[0_0_80px_rgba(217,119,6,0.8)]"
           aria-hidden="true"
         >
           SCHEDULECAL<span className="text-amber-600 opacity-80 group-hover:opacity-100">.</span>
         </h1>
      </div>
    </footer>
  )
}

export default memo(Footer)