"use client"

import { useEffect } from "react"

/** Progressive enhancement: HTML stays readable before hydration and without JS. */
export function PortfolioMotion() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const precisePointer = window.matchMedia("(hover: hover) and (pointer: fine)")
    let cleanupMotion = () => {}

    const setup = () => {
      cleanupMotion()
      if (reducedMotion.matches) return
      const animations: Animation[] = []
      const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          const element = entry.target as HTMLElement
          const delay = Number(element.dataset.delay || 0)
          animations.push(element.animate([
            { opacity: 0, transform: "translateY(42px) scale(.98)" },
            { opacity: 1, transform: "translateY(0) scale(1)" },
          ], { duration: 850, delay, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }))
          revealObserver.unobserve(element)
        })
      }, { threshold: .08 })
      document.querySelectorAll("[data-reveal]").forEach(element => revealObserver.observe(element))

      const zoneObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => entry.target.classList.toggle("in-view", entry.isIntersecting))
      }, { rootMargin: "60px" })
      document.querySelectorAll(".motion-zone").forEach(element => zoneObserver.observe(element))

      const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          document.querySelectorAll<HTMLAnchorElement>(".dock-link").forEach(link => {
            if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location")
            else link.removeAttribute("aria-current")
          })
        })
      }, { rootMargin: "-20% 0px -45% 0px" })
      document.querySelectorAll("#home,#projects,#experience,#about,#contact").forEach(element => sectionObserver.observe(element))

      const pointerCleanups: Array<() => void> = []
      if (precisePointer.matches) {
        document.querySelectorAll<HTMLElement>("[data-tilt]").forEach(card => {
          let frame = 0
          const move = (event: PointerEvent) => {
            cancelAnimationFrame(frame)
            const { clientX, clientY } = event
            frame = requestAnimationFrame(() => {
              const rect = card.getBoundingClientRect()
              const x = (clientX - rect.left) / rect.width - .5
              const y = (clientY - rect.top) / rect.height - .5
              card.style.setProperty("--rx", `${-y * 7}deg`)
              card.style.setProperty("--ry", `${x * 7}deg`)
            })
          }
          const leave = () => {
            cancelAnimationFrame(frame)
            card.style.setProperty("--rx", "0deg")
            card.style.setProperty("--ry", "0deg")
          }
          card.addEventListener("pointermove", move, { passive: true })
          card.addEventListener("pointerleave", leave)
          pointerCleanups.push(() => {
            leave()
            card.removeEventListener("pointermove", move)
            card.removeEventListener("pointerleave", leave)
          })
        })
      }

      let scrollFrame = 0
      const progress = document.querySelector<HTMLElement>(".reading-progress")
      const updateProgress = () => {
        cancelAnimationFrame(scrollFrame)
        scrollFrame = requestAnimationFrame(() => {
          const total = document.documentElement.scrollHeight - window.innerHeight
          if (progress) progress.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`
        })
      }
      const updateVisibility = () => document.documentElement.classList.toggle("motion-paused", document.hidden)
      updateProgress()
      updateVisibility()
      window.addEventListener("scroll", updateProgress, { passive: true })
      window.addEventListener("resize", updateProgress, { passive: true })
      document.addEventListener("visibilitychange", updateVisibility)
      cleanupMotion = () => {
        revealObserver.disconnect()
        zoneObserver.disconnect()
        sectionObserver.disconnect()
        animations.forEach(animation => animation.cancel())
        pointerCleanups.forEach(cleanup => cleanup())
        cancelAnimationFrame(scrollFrame)
        window.removeEventListener("scroll", updateProgress)
        window.removeEventListener("resize", updateProgress)
        document.removeEventListener("visibilitychange", updateVisibility)
        document.querySelectorAll(".motion-zone").forEach(element => element.classList.remove("in-view"))
        document.documentElement.classList.remove("motion-paused")
      }
    }

    setup()
    reducedMotion.addEventListener("change", setup)
    precisePointer.addEventListener("change", setup)
    return () => {
      cleanupMotion()
      reducedMotion.removeEventListener("change", setup)
      precisePointer.removeEventListener("change", setup)
    }
  }, [])

  return null
}
