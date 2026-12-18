import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// The type of study room, such as a silent zone or a group study room.
export const RoomTypes: CollectionConfig = {
  slug: 'room-types',
  labels: { singular: 'Room type', plural: 'Room types' },
  admin: { useAsTitle: 'name' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'name', type: 'text', required: true },
    slug,
    { name: 'description', type: 'textarea' },
    {
      name: 'noiseLevel',
      label: 'Noise level',
      type: 'select',
      options: [
        { label: 'Silent', value: 'silent' },
        { label: 'Quiet discussion', value: 'quiet' },
        { label: 'Group work', value: 'group' },
      ],
    },
    {
      name: 'rooms',
      type: 'join',
      collection: 'clinics',
      on: 'roomType',
    },
  ],
}
