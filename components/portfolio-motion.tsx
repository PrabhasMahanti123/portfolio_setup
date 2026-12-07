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
          element.querySelectorAll<HTMLElement>(".word-reveal").forEach((word, index) => {
            animations.push(word.animate([
              { transform: "translateY(110%) rotate(3deg)", opacity: 0 },
              { transform: "translateY(0) rotate(0)", opacity: 1 },
            ], { duration: 750, delay: delay + index * 65, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }))
          })
          Array.from(element.querySelectorAll<HTMLElement>(".tag-list li,.skill-list li")).slice(0, 8).forEach((tag, index) => {
            animations.push(tag.animate([
              { transform: "translateY(12px)", opacity: 0 },
              { transform: "translateY(0)", opacity: 1 },
            ], { duration: 500, delay: delay + 160 + index * 45, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }))
          })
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
          entry.target.classList.add("section-arrived")
          document.querySelectorAll<HTMLAnchorElement>(".dock-link").forEach(link => {
            if (link.hash === `#${entry.target.id}`) link.setAttribute("aria-current", "location")
            else link.removeAttribute("aria-current")
          })
        })
      }, { rootMargin: "-20% 0px -45% 0px" })
      document.querySelectorAll("#home,#projects,#experience,#about,#contact").forEach(element => sectionObserver.observe(element))

      const pointerCleanups: Array<() => void> = []
      if (precisePointer.matches) {
        document.querySelectorAll<HTMLElement>(".button").forEach(button => {
          let frame = 0
          const move = (event: PointerEvent) => {
            if (button.matches(":disabled")) return
            cancelAnimationFrame(frame)
            const { clientX, clientY } = event
            frame = requestAnimationFrame(() => {
              const rect = button.getBoundingClientRect()
              const x = Math.max(-1, Math.min(1, (clientX - rect.left) / rect.width * 2 - 1))
              const y = Math.max(-1, Math.min(1, (clientY - rect.top) / rect.height * 2 - 1))
              button.style.setProperty("--mag-x", `${x * 5}px`)
              button.style.setProperty("--mag-y", `${y * 4}px`)
            })
          }
          const leave = () => {
            cancelAnimationFrame(frame)
            button.style.setProperty("--mag-x", "0px")
            button.style.setProperty("--mag-y", "0px")
          }
          button.addEventListener("pointermove", move, { passive: true })
          button.addEventListener("pointerleave", leave)
          pointerCleanups.push(() => {
            leave()
            button.removeEventListener("pointermove", move)
            button.removeEventListener("pointerleave", leave)
          })
        })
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
      const journey = document.querySelector<HTMLElement>(".project-journey")
      const track = document.querySelector<HTMLElement>(".journey-track")
      const dock = document.querySelector<HTMLElement>(".floating-dock")
      const chapterLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>("[data-chapter]"))
      const panels = Array.from(track?.querySelectorAll<HTMLElement>(".journey-panel") ?? [])
      let activeChapter = -1
      const wideScreen = window.matchMedia("(min-width: 1000px)")
      document.documentElement.classList.add("journey-enhanced")
      const jumpToChapter = (event: MouseEvent) => {
        if (!journey || !wideScreen.matches) return
        event.preventDefault()
        const index = Number((event.currentTarget as HTMLElement).dataset.chapter)
        const top = journey.getBoundingClientRect().top + window.scrollY
        window.scrollTo({ top: top + index / 2 * (journey.offsetHeight - window.innerHeight), behavior: "smooth" })
      }
      chapterLinks.forEach(link => link.addEventListener("click", jumpToChapter))
      const focusChapter = (event: FocusEvent) => {
        if (!journey || !wideScreen.matches) return
        const panel = (event.target as HTMLElement).closest(".journey-panel")
        if (!panel) return
        const index = Array.from(journey.querySelectorAll(".journey-panel")).indexOf(panel)
        const top = journey.getBoundingClientRect().top + window.scrollY
        window.scrollTo({ top: top + index / 2 * (journey.offsetHeight - window.innerHeight), behavior: "instant" })
      }
      journey?.addEventListener("focusin", focusChapter)
      const updateProgress = () => {
        cancelAnimationFrame(scrollFrame)
        scrollFrame = requestAnimationFrame(() => {
          const total = document.documentElement.scrollHeight - window.innerHeight
          if (progress) progress.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`
          dock?.classList.toggle("dock-at-home", window.scrollY < window.innerHeight * .6)
          if (journey && track) {
            if (wideScreen.matches) {
              const rect = journey.getBoundingClientRect()
              const fraction = Math.max(0, Math.min(1, -rect.top / (journey.offsetHeight - window.innerHeight)))
              track.style.transform = `translate3d(${-fraction * (track.scrollWidth - track.clientWidth)}px,0,0)`
              const position = fraction * (panels.length - 1)
              panels.forEach((panel, index) => {
                const offset = Math.max(-1, Math.min(1, index - position))
                panel.style.setProperty("--chapter-art-shift", `${offset * 72}px`)
                panel.style.setProperty("--chapter-copy-shift", `${offset * 32}px`)
              })

              const nextChapter = Math.round(position)
              if (nextChapter !== activeChapter) {
                activeChapter = nextChapter
                chapterLinks.forEach((link, index) => {
                  if (index === activeChapter) link.setAttribute("aria-current", "step")
                  else link.removeAttribute("aria-current")
                })
              }
            } else track.style.removeProperty("transform")
          }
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
        document.querySelectorAll(".section-arrived").forEach(element => element.classList.remove("section-arrived"))
        document.documentElement.classList.remove("motion-paused")
        document.documentElement.classList.remove("journey-enhanced")
        track?.style.removeProperty("transform")
        panels.forEach(panel => {
          panel.style.removeProperty("--chapter-art-shift")
          panel.style.removeProperty("--chapter-copy-shift")
        })
        dock?.classList.remove("dock-at-home")
        chapterLinks.forEach(link => { link.removeEventListener("click", jumpToChapter); link.removeAttribute("aria-current") })
        journey?.removeEventListener("focusin", focusChapter)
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
