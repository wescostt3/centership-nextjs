'use client'

import { useEffect, useRef } from 'react'

interface Options {
  threshold?: number
  once?: boolean
}

export function useScrollReveal<T extends HTMLElement>(options: Options = {}) {
  const { threshold = 0.1, once = true } = options
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            if (once) observer.unobserve(entry.target)
          }
        })
      },
      { threshold },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, once])

  return ref
}
