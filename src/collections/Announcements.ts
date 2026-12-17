import type { CollectionConfig } from 'payload'
import { publicContent } from '../access'
import { checkUniqueSlug } from '../lib/modelIntegrity'
import { slug } from './fields'

// Short updates for students, such as extended exam hours or room closures.
export const Announcements: CollectionConfig = {
  slug: 'announcements',
  labels: { singular: 'Announcement', plural: 'Announcements' },
  admin: { useAsTitle: 'title' },
  access: publicContent,
  hooks: { beforeChange: [checkUniqueSlug] },
  fields: [
    { name: 'title', type: 'text', required: true },
    slug,
    { name: 'message', type: 'textarea', required: true },
    { name: 'publishedAt', label: 'Published at', type: 'date' },
  ],
}