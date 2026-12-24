// The study rooms, /rooms, with a filter in the address: /rooms?facility=lockers lists only the
// rooms that have that facility. The filter is a plain GET form, so it works without JavaScript,
// the Back button returns to it, and a filtered list can be bookmarked or shared.
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { FramedCard } from '@/components/site/FramedCard'
import { Notice } from '@/components/site/Notice'
import { PageTitle } from '@/components/site/PageTitle'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { NativeSelect, NativeSelectOption } from '@/components/ui/native-select'
import { formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

const ROOMS_IMAGE = 'clinic-tools'

export const metadata: Metadata = {
  title: 'Study rooms',
  description: 'Choose a study room below and book a time slot.',
}

type Props = { searchParams?: Promise<{ facility?: string }> }

export default async function RoomsPage({ searchParams }: Props = {}) {
  const { facility = '' } = (await searchParams) ?? {}
  const payload = await getPayload({ config })

  // Alle faciliteiten voor het dropdown-menu, en de gekozen faciliteit (geen bij onbekende waarde).
  const choices = (
    await payload.find({ collection: 'facilities', sort: 'name', depth: 0, limit: 100 })
  ).docs
  const chosen = choices.find((item) => item.slug === facility)

  const rooms = (
    await payload.find({
      collection: 'clinics',
      where: chosen ? { facilities: { in: [chosen.id] } } : {},
      sort: 'name',
      depth: 1,
      limit: 100,
    })
  ).docs

  const picture = (
    await payload.find({
      collection: 'media',
      where: { filename: { contains: ROOMS_IMAGE } },
      limit: 1,
    })
  ).docs[0]

  return (
    <div className="grid gap-block pb-6">
      <PageTitle
        title="Study rooms"
        intro="Choose a study room below and book a time slot."
        image={imageFrom(picture)}
      />

      {/* R7: plain GET-filter in de URL */}
      <form method="get" className="flex flex-wrap items-end gap-3 px-6 sm:px-10 lg:px-14">
        <div className="grid gap-2">
          <Label htmlFor="facility">Facility</Label>
          <NativeSelect id="facility" name="facility" defaultValue={chosen?.slug ?? ''}>
            <NativeSelectOption value="">Any facility</NativeSelectOption>
            {choices.map((item) => (
              <NativeSelectOption key={item.id} value={item.slug}>
                {item.name}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <Button type="submit">Show rooms</Button>
        {chosen && (
          <ButtonLink href="/rooms" variant="secondary">
            Show all rooms
          </ButtonLink>
        )}
      </form>

      {/* role="status": een screenreader leest voor hoeveel ruimtes het filter toont. */}
      <p role="status" className="px-6 font-semibold sm:px-10 lg:px-14">
        {chosen
          ? `Study rooms with ${chosen.name}: ${rooms.length}`
          : `All study rooms: ${rooms.length}`}
      </p>

      {rooms.length === 0 && !chosen ? (
        <Notice tone="warning" label="Not open yet" className="mx-6 max-w-3xl sm:mx-10 lg:mx-14">
          <p className="font-heading text-xl font-extrabold">The study rooms open soon</p>
          <p>When they open, you can book a time slot on this page.</p>
        </Notice>
      ) : rooms.length === 0 ? (
        <Notice tone="warning" label="No room" className="mx-6 max-w-3xl sm:mx-10 lg:mx-14">
          <p>No study room matches this filter.</p>
          <ButtonLink href="/rooms" variant="secondary" className="mt-2 w-fit">
            Show all rooms
          </ButtonLink>
        </Notice>
      ) : (
        <ul className="grid max-w-3xl gap-block px-6 sm:px-10 lg:px-14">
          {rooms.map((room) => {
            const locationName =
              typeof room.location === 'object' && room.location !== null
                ? room.location.name
                : null
            const roomTypeName =
              typeof room.roomType === 'object' && room.roomType !== null
                ? room.roomType.name
                : null
            const facilityNames = (room.facilities ?? [])
              .filter((item) => typeof item === 'object' && item !== null)
              .map((item) => item.name)
              .join(', ')

            return (
              <li key={room.id} className="grid">
                <FramedCard
                  title={room.name}
                  href={`/rooms/${room.slug}`}
                  accent="coral"
                  headingLevel="h2"
                >
                  <p className="font-semibold">{formatWhen(room)}</p>
                  <p>{room.summary}</p>
                  {locationName && (
                    <p>
                      <span className="font-semibold">Location:</span> {locationName}
                    </p>
                  )}
                  {roomTypeName && (
                    <p>
                      <span className="font-semibold">Room type:</span> {roomTypeName}
                    </p>
                  )}
                  {room.capacity && (
                    <p>
                      <span className="font-semibold">Capacity:</span> Fits {room.capacity} people
                    </p>
                  )}
                  {facilityNames && (
                    <p>
                      <span className="font-semibold">Facilities:</span> {facilityNames}
                    </p>
                  )}
                  <ButtonLink href={`/rooms/${room.slug}`} className="w-fit">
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
