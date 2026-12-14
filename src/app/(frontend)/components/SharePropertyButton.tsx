'use client'

import { useState } from 'react'
import { Share2 } from 'lucide-react'

interface SharePropertyButtonProps {
  title: string
  slug: string
  className: string
}

export function SharePropertyButton({ title, slug, className }: SharePropertyButtonProps) {
  const [announcement, setAnnouncement] = useState('')

  const share = async () => {
    const url = new URL(`/properties/${slug}`, window.location.origin).toString()

    try {
      if (navigator.share) {
        await navigator.share({ title, url })
        return
      }

      await navigator.clipboard.writeText(url)
      setAnnouncement(`Link copied for ${title}`)
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      setAnnouncement(`Unable to share ${title}`)
    }
  }

  return (
    <>
      <button
        type="button"
        className={className}
        aria-label={`Share ${title}`}
        title={`Share ${title}`}
        onClick={share}
      >
        <Share2 size={16} aria-hidden="true" />
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {announcement}
      </span>
    </>
  )
}
