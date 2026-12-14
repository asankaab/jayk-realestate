import { notFound } from 'next/navigation'
import { payloadClient } from '@/app/lib/payloadClient'
import { updateProperty } from '../../actions'
import { PropertyForm } from '../../PropertyForm'
import { auth } from '@clerk/nextjs/server'

function getPlainTextFromRichText(node: any): string {
  if (!node) return ''
  if (typeof node.text === 'string') return node.text
  if (!Array.isArray(node.children)) return ''

  return node.children
    .map((child: any) => getPlainTextFromRichText(child))
    .filter(Boolean)
    .join('\n\n')
}

export default async function EditPropertyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const { userId } = await auth()

  if (!userId) {
    notFound()
  }

  const userQuery = await payloadClient.find({
    collection: 'users',
    where: { clerkId: { equals: userId } },
    limit: 1,
    depth: 0,
    select: { clerkId: true },
  })
  
  const user = userQuery.docs[0]
  if (!user) {
    notFound()
  }

  let property
  try {
    property = await payloadClient.findByID({
      collection: 'properties',
      id,
      depth: 1,
      select: {
        title: true,
        addedBy: true,
        status: true,
        images: true,
        description: true,
        price: true,
        location: true,
        bedrooms: true,
        bathrooms: true,
        area: true,
      },
    })
  } catch (error) {
    notFound()
  }

  // Ensure the logged in user is the one who added the property
  const addedById = typeof property.addedBy === 'object' ? property.addedBy.id : property.addedBy
  if (addedById !== user.id) {
    notFound()
  }

  return (
    <div>
      <PropertyForm 
        onSubmit={updateProperty.bind(null, id)} 
        title="Edit Property" 
        initialData={{
          id: String(property.id),
          title: property.title,
          description: getPlainTextFromRichText(property.description?.root),
          status: property.status,
          price: property.price,
          location: property.location,
          bedrooms: property.bedrooms,
          bathrooms: property.bathrooms,
          area: property.area,
          images: Array.isArray(property.images) 
            ? property.images.map((img: any) => 
                typeof img === 'object' ? { id: img.id, url: img.url } : { id: img, url: '' }
              ).filter(img => img.url)
            : [],
        }}
      />
    </div>
  )
}
