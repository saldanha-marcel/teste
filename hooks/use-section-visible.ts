"use client"

import { useEffect, useState } from "react"

export function useSectionVisible(sectionId: string, rootMargin = "0px") {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const section = document.getElementById(sectionId)

    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting)
      },
      { rootMargin }
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [sectionId, rootMargin])

  return isVisible
}
