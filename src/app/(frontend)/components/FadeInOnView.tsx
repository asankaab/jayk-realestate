'use client'

import { useEffect } from 'react'

const textSelector =
  'h1, h2, h3, h4, h5, h6, p, a, span, li, label, button, small, strong, em, blockquote'

export function FadeInOnView() {
  useEffect(() => {
    let intersectionObserver: IntersectionObserver | undefined
    let contentObserver: MutationObserver | undefined
    let startTimer: number | undefined
    let scanTimer: number | undefined
    let cancelled = false

    const startObserving = () => {
      if (cancelled) return

      const main = document.querySelector('main')
      if (!main) return

      const sectionIndexes = new Map<HTMLElement, number>()
      const parentIndexes = new Map<HTMLElement, number>()

      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        intersectionObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.setAttribute('data-fade-in-visible', '')
                intersectionObserver?.unobserve(entry.target)
              }
            })
          },
          { threshold: 0.05, rootMargin: '0px 0px -5% 0px' },
        )
      }

      const observeText = () => {
        const targets = Array.from(main.querySelectorAll<HTMLElement>(textSelector))

        targets.forEach((target) => {
          if (target.hasAttribute('data-fade-in')) return

          target.setAttribute('data-fade-in', '')

          if (!intersectionObserver) {
            target.setAttribute('data-fade-in-visible', '')
            return
          }

          const section = target.closest('section')
          const group = section ?? target.parentElement
          if (group) {
            const indexes = section ? sectionIndexes : parentIndexes
            const index = indexes.get(group) ?? 0
            indexes.set(group, index + 1)
            target.style.setProperty('--fade-in-delay', `${Math.min(index, 6) * 90}ms`)
          }

          // Commit the initial hidden state so elements already in view, including
          // the hero, animate when the observer reports their first intersection.
          target.getBoundingClientRect()
          intersectionObserver.observe(target)
        })
      }

      observeText()

      // Next can replace loading.tsx with the resolved page after this component
      // mounts. Keep observing the main tree so that newly rendered text is picked up.
      contentObserver = new MutationObserver(() => {
        if (scanTimer) window.clearTimeout(scanTimer)
        scanTimer = window.setTimeout(observeText, 100)
      })
      contentObserver.observe(main, { childList: true, subtree: true })
    }

    const deferStart = () => {
      startTimer = window.setTimeout(startObserving, 250)
    }

    if (document.readyState === 'complete') {
      deferStart()
    } else {
      window.addEventListener('load', deferStart, { once: true })
    }

    return () => {
      cancelled = true
      window.removeEventListener('load', deferStart)
      if (startTimer) window.clearTimeout(startTimer)
      if (scanTimer) window.clearTimeout(scanTimer)
      intersectionObserver?.disconnect()
      contentObserver?.disconnect()
    }
  }, [])

  return null
}
