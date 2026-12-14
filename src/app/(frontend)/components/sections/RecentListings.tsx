import { payloadClient } from '@/app/lib/payloadClient'
import { unstable_cache } from 'next/cache'
import { SectionTitle, Body } from '../Text/Text'
import { PropertyListings } from '../PropertyListings'
import type { PropertyCardData } from '../PropertyCard'

const getProperties = unstable_cache(
  async () => {
    const data = await payloadClient.find({
      collection: 'properties',
      sort: '-createdAt',
      depth: 1, // Add depth to populate relationships
      limit: 10,
      select: {
        title: true,
        slug: true,
        images: true,
        featured: true,
        status: true,
        price: true,
        location: true,
        bedrooms: true,
        bathrooms: true,
        area: true,
      },
    })

    return data
  },
  ['home-properties-list'],
  { tags: ['properties'] },
)

export async function RecentListings() {
  const { docs: properties }: { docs: PropertyCardData[] } = await getProperties()

  return (
    <section>
      <div className="wrapper">
        <SectionTitle>Recent Listings</SectionTitle>
        <PropertyListings properties={properties} />
        {properties.length === 0 && <Body>No properties found.</Body>}
      </div>
    </section>
  )
}
