import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// A building or library where study rooms are located.
export const Locations: CollectionConfig = {
  slug: 'locations',
  labels: { singular: 'Location', plural: 'Locations' },
  admin: { useAsTitle: 'name' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slug,
    { name: 'address', type: 'text', required: true },
    { name: 'openingHours', label: 'Opening hours', type: 'text' },
    { name: 'description', type: 'textarea' },
    {
      name: 'rooms',
      type: 'join',
      collection: 'clinics',
      on: 'location',
    },
  ],
}
