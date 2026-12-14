import React from 'react'
import Link from 'next/link'
import type { Media, Property } from '@/payload-types'
import styles from './PropertyCard.module.css'
import Button from './Button'
import { WatchlistButton } from '@/app/(frontend)/components/WatchlistButton'
import { SharePropertyButton } from './SharePropertyButton'
import { Body, Heading3, Small } from './Text/Text'
import Image from 'next/image'

interface PropertyCardProps {
  property: PropertyCardData
}

export type PropertyCardData = Pick<
  Property,
  | 'id'
  | 'title'
  | 'slug'
  | 'images'
  | 'featured'
  | 'status'
  | 'price'
  | 'location'
  | 'bedrooms'
  | 'bathrooms'
  | 'area'
>

export const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const firstImage = property.images?.[0] as Media | undefined
  const detailsLabel = `View details for ${property.title}`

  return (
    <div className={styles.propertyCard}>
      <Link href={`/properties/${property.slug}`} aria-label={detailsLabel}>
        <div className={styles.propertyImageContainer}>
          {firstImage && firstImage.url ? (
            <Image
              src={firstImage.url}
              alt=""
              className={styles.propertyImage}
              fill
              sizes="(max-width: 767px) min(360px, calc(90vw - 29px)), (max-width: 1023px) 45vw, 24vw"
              quality={60}
            />
          ) : (
            <div className={styles.noImagePlaceholder}>No Image</div>
          )}
          {property.featured && <div className={styles.featuredBadge}>Featured</div>}
          <div
            className={`${styles.propertyStatusBadge} ${property.status == 'Sold' ? styles.propertyStatusSold : ''}`}
          >
            {property.status}
          </div>
        </div>
      </Link>
      <div className={styles.propertyDetails}>
        <div>
          <Heading3 color="primary">${property.price.toLocaleString()}</Heading3>
          <Body>{property.title}</Body>
        </div>
        <Small color="primary">{property.location}</Small>
        <div>
          <div className={styles.propertySpecs}>
            <div className={styles.propertyFeatures}>
              <Small>
                Beds: <strong>{property.bedrooms}</strong>
              </Small>
              <Small>
                Baths: <strong>{property.bathrooms}</strong>
              </Small>
            </div>
            <Small>
              Sq.Ft: <strong>{property.area}</strong>
            </Small>
          </div>
          <div className={styles.buttonContainer}>
            <Button
              color="primary"
              fill="outlined"
              href={`/properties/${property.slug}`}
              aria-label={detailsLabel}
            >
              View Details
            </Button>
            <div className={styles.actionContainer}>
              <WatchlistButton propertyId={property.id} />
              <SharePropertyButton
                title={property.title}
                slug={property.slug || String(property.id)}
                className={styles.actionButton}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
