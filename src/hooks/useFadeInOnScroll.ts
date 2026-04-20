import { useEffect, useRef, useCallback } from "react"

interface UseFadeInOnScrollOptions {
  threshold?: number | number[]
  rootMargin?: string
}

export function useFadeInOnScroll(
  options: UseFadeInOnScrollOptions = {}
) {
  const ref = useRef<HTMLDivElement>(null)
  const observerRef = useRef<IntersectionObserver | null>(null)

  const createObserver = useCallback(() => {
    if (observerRef.current) return

    const { threshold = 0.1, rootMargin = "0px" } = options

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
            // Optionally stop observing after it's visible
            observerRef.current?.unobserve(entry.target)
          }
        })
      },
      { threshold, rootMargin }
    )

    const sections = ref.current?.querySelectorAll(".fade-in-section")
    sections?.forEach((section) => observerRef.current?.observe(section))
  }, [options])

  useEffect(() => {
    createObserver()

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
        observerRef.current = null
      }
    }
  }, [createObserver])

  return ref
}