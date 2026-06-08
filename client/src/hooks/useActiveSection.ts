import { useEffect, useState } from 'react'

const SECTION_IDS = ['home', 'skills', 'experience', 'projects', 'education', 'contact']

export default function useActiveSection(): string {
  const [active, setActive] = useState<string>('home')

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (!el) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id)
        },
        { threshold: 0.4 }
      )

      observer.observe(el)
      observers.push(observer)
    })

    return () => observers.forEach((o) => o.disconnect())
  }, [])

  return active
}
