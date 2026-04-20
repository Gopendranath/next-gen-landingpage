import { Button } from "@/components/ui/button"
import { useState, useEffect, memo } from "react"
import { navLinks } from "@/data/nav"

function NavbarComponent() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  // Throttled scroll handler
  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20)
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Debounced resize handler
  useEffect(() => {
    let resizeTimer: ReturnType<typeof setTimeout>
    const handleResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        const mobile = window.innerWidth < 945
        if (mobile) {
          setIsMenuOpen(false)
        }
      }, 150)
    }

    window.addEventListener("resize", handleResize, { passive: true })
    return () => {
      window.removeEventListener("resize", handleResize)
      clearTimeout(resizeTimer)
    }
  }, [])

  return (
    <nav className="sticky top-0 z-50 flex w-full justify-center overflow-x-clip">
      <div
        className={`transition-all duration-500 ease-in-out ${
          isScrolled
            ? "w-full border-b border-border/50 bg-background/85 shadow-sm backdrop-blur-md sm:mt-4 sm:w-[95%] sm:rounded-full sm:border sm:border-border/40 sm:bg-background/70 sm:shadow-[0_8px_30px_rgb(0,0,0,0.12)] sm:backdrop-blur-xl lg:w-[1024px]"
            : "mt-0 w-full border-b border-border/50 bg-background/80 backdrop-blur-md"
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-500 sm:px-6 ${
            isScrolled ? "h-14" : "h-16"
          }`}
        >
          <div className="flex min-w-0 items-center gap-4 sm:gap-8">
            <a
              href="#"
              className="flex min-w-0 items-center gap-2 text-lg font-semibold text-foreground sm:text-xl"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5 shrink-0 text-primary sm:h-6 sm:w-6"
              >
                <rect
                  x="3"
                  y="4"
                  width="18"
                  height="18"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path d="M3 10H21" stroke="currentColor" strokeWidth="2" />
                <path
                  d="M8 2V6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M16 2V6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span className="truncate">ScheduleCal.com</span>
            </a>
            <div className="hidden items-center gap-6 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <a
              href="#"
              className="hidden text-sm text-muted-foreground hover:text-foreground md:block"
            >
              Sign in
            </a>
            <Button 
              className="hidden rounded-lg bg-primary px-3 text-sm text-primary-foreground hover:bg-primary/80 sm:px-4 md:block"
            >
              Get started
            </Button>
            
            {/* Hamburger Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`inline-flex flex-col gap-1.5 md:hidden`}
              aria-label="Toggle menu"
            >
              <span className={`block h-0.5 w-6 bg-foreground transition-all ${isMenuOpen ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`block h-0.5 w-6 bg-foreground transition-all ${isMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-6 bg-foreground transition-all ${isMenuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
            isMenuOpen ? 'max-h-64' : 'max-h-0'
          }`}
        >
          <div className="border-t border-border/50 px-4 py-4 sm:px-6">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link}
                </a>
              ))}
              <a
                href="#"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Sign in
              </a>
              <Button className="mt-2 w-full rounded-lg bg-primary text-primary-foreground hover:bg-primary/80">
                Get started
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default memo(NavbarComponent)
