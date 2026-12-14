'use client'
import React, { useRef, useState, useEffect } from 'react'
import { PropertyCard, type PropertyCardData } from './PropertyCard'
import styles from './PropertyListings.module.css'
import propertyCardStyles from './PropertyCard.module.css'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'

interface PropertyListingsProps {
  properties: PropertyCardData[]
}

export const PropertyListings: React.FC<PropertyListingsProps> = ({ properties }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const dragState = useRef<{ pointerId: number; startX: number; startScrollLeft: number; moved: boolean; lastX: number; lastTime: number; velocity: number } | null>(null)

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    const container = scrollContainerRef.current
    if (!container) return
    dragState.current = { pointerId: event.pointerId, startX: event.clientX, startScrollLeft: container.scrollLeft, moved: false, lastX: event.clientX, lastTime: performance.now(), velocity: 0 }
  }

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragState.current
    const container = scrollContainerRef.current
    if (!drag || !container || drag.pointerId !== event.pointerId) return
    const delta = event.clientX - drag.startX
    if (Math.abs(delta) > 5 && !drag.moved) {
      drag.moved = true
      if (event.pointerType === 'mouse') container.setPointerCapture(event.pointerId)
    }
    if (drag.moved) {
      container.scrollLeft = drag.startScrollLeft - delta
      event.preventDefault()
      const now = performance.now()
      const elapsed = now - drag.lastTime
      if (elapsed > 0) drag.velocity = (event.clientX - drag.lastX) / elapsed
      drag.lastX = event.clientX
      drag.lastTime = now
    }
  }

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const container = scrollContainerRef.current
    if (dragState.current?.pointerId === event.pointerId) {
      const drag = dragState.current
      if (drag.moved && event.pointerType === 'mouse' && container?.hasPointerCapture(event.pointerId)) {
        container.releasePointerCapture(event.pointerId)
      }
      dragState.current = null
    }
  }

  const checkScrollability = () => {
    const container = scrollContainerRef.current
    if (container) {
      const { scrollLeft, scrollWidth, clientWidth } = container
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1)
    }
  }

  const scroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current
    if (container) {
      const propertyCard = container.querySelector(`.${styles.propertyCardWrapper}`)
      const scrollAmount = propertyCard ? propertyCard.clientWidth : container.clientWidth * 0.8
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    }
  }

  useEffect(() => {
    checkScrollability()
    window.addEventListener('resize', checkScrollability)
    const container = scrollContainerRef.current
    if (container) {
      container.addEventListener('scroll', checkScrollability)
    }
    return () => {
      window.removeEventListener('resize', checkScrollability)
      if (container) {
        container.removeEventListener('scroll', checkScrollability)
      }
    }
  }, [properties])

  return (
    <div className={styles.PropertyListingsContainer}>
      <div className={styles.propertiesGrid} ref={scrollContainerRef} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} onClickCapture={(event) => { if (dragState.current?.moved) { event.preventDefault(); event.stopPropagation(); dragState.current = null } }}>
        {properties.map((property) => (
          <div key={property.id} className={styles.propertyCardWrapper}>
            <PropertyCard property={property} />
          </div>
        ))}
        <div className={styles.propertyCardWrapper}>
          <Link
            href="/properties"
            className={propertyCardStyles.propertyCard}
            style={{ justifyContent: 'center', alignItems: 'center', textDecoration: 'none' }}
          >
            <span className={propertyCardStyles.morePropertiesPrompt}>See more properties</span>
          </Link>
        </div>
      </div>
      {canScrollLeft && (
        <button
          type="button"
          className={`${styles.scrollButton} ${styles.left}`}
          aria-label="Scroll property listings left"
          onClick={() => scroll('left')}
        >
          <ChevronLeft aria-hidden="true" />
        </button>
      )}
      {canScrollRight && (
        <button
          type="button"
          className={`${styles.scrollButton} ${styles.right}`}
          aria-label="Scroll property listings right"
          onClick={() => scroll('right')}
        >
          <ChevronRight aria-hidden="true" />
        </button>
      )}
    </div>
  )
}
