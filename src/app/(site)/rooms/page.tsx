// The study rooms list page, where the menu's "Study rooms" link goes. It lists every room
// with a link to its own page. Until an editor adds a room in /admin, it says so honestly and
// explains what the page will show, instead of showing an empty page.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

// The picture from the media library (the seed uploads it). To use another one, upload it
// in /admin and put its file name here.
const CLINIC_IMAGE = 'clinic-tools'

export const metadata: Metadata = {
  title: 'Study rooms',
  description: 'Browse the StudieHub study rooms and book a time slot.',
}

export default async function ClinicsPage() {
  const payload = await getPayload({ config })
  // Newest first: the room added last is usually the one that is on now.
  const clinics = (
    await payload.find({ collection: 'clinics', sort: '-createdAt', depth: 1, limit: 20 })
  ).docs
  const picture = (
    await payload.find({
      collection: 'media',
      where: { filename: { contains: CLINIC_IMAGE } },
      limit: 1,
    })
  ).docs[0]

  return (
    <div className="pb-6">
      <PageTitle
        title="Study rooms"
        intro="Choose a study room below and book a time slot."
        image={imageFrom(picture)}
      />
      {clinics.length === 0 ? (
        <Notice tone="warning" label="Not open yet" className="max-w-3xl">
          <p className="font-heading text-xl font-extrabold">No study rooms yet</p>
          <p>Once study rooms are added, you can browse them on this page and book a time slot.</p>
        </Notice>
      ) : (
        <ul className="grid max-w-3xl gap-block">
          {clinics.map((clinic) => {
            const location =
              typeof clinic.location === 'object' && clinic.location ? clinic.location : null
            const roomType =
              typeof clinic.roomType === 'object' && clinic.roomType ? clinic.roomType : null
            const facilities = Array.isArray(clinic.facilities)
              ? clinic.facilities.filter(
                  (facility) => typeof facility === 'object' && facility !== null,
                )
              : []

            return (
              <li key={clinic.id} className="grid">
                <FramedCard
                  title={clinic.name}
                  href={`/rooms/${clinic.slug}`}
                  accent="coral"
                  headingLevel="h2"
                >
                  <p className="font-semibold">{formatWhen(clinic)}</p>
                  <p>{clinic.summary}</p>
                  {location && (
                    <p>
                      <span className="font-semibold">Location:</span> {location.name}
                    </p>
                  )}
                  {roomType && (
                    <p>
                      <span className="font-semibold">Room type:</span> {roomType.name}
                    </p>
                  )}
                  {clinic.capacity && (
                    <p>
                      <span className="font-semibold">Capacity:</span> Fits {clinic.capacity} people
                    </p>
                  )}
                  {facilities.length > 0 && (
                    <p>
                      <span className="font-semibold">Facilities:</span>{' '}
                      {facilities.map((facility) => facility.name).join(', ')}
                    </p>
                  )}
                  <ButtonLink href={`/rooms/${clinic.slug}`} className="w-fit">
                    Book a time slot
                  </ButtonLink>
                </FramedCard>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
