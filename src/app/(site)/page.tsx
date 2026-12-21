// The home page. It shows what a user comes to do: book a study room. Everything on it comes from
// the records editors keep in /admin (the home page's title and intro, the room, announcements, and
// the pricing rule in the Site facts global), never from a copy typed here, so a fact changed in
// /admin is right on every page at once.
import { getPayload } from 'payload'
import { ButtonLink } from '@/components/site/ButtonLink'
import { Hero } from '@/components/site/Hero'
import { Notice } from '@/components/site/Notice'
import { Badge } from '@/components/ui/badge'
import { SITE_NAME } from '@/content/campus-cycle'
import { formatWhen, imageFrom } from '@/lib/format'
import config from '@/payload.config'

// Read the database on every visit, never once while the site is built: editors' changes then show
// at once, and the build needs no database.
export const dynamic = 'force-dynamic'

// The home page's picture, from the media library. To use another one, upload it in /admin and put
// its file name here.
const HOME_IMAGE = 'study-room.jpg'

export default async function HomePage() {
  const payload = await getPayload({ config })
  // One after the other, not all at once: simple to read, and quick enough for a page this small.
  const home = (
    await payload.find({ collection: 'pages', where: { slug: { equals: 'home' } }, limit: 1 })
  ).docs[0]
  const picture = (
    await payload.find({
      collection: 'media',
      where: { filename: { contains: HOME_IMAGE } },
      limit: 1,
    })
  ).docs[0]
  // The newest clinic: the one a user can book now.
  const clinic = (
    await payload.find({ collection: 'clinics', sort: '-createdAt', depth: 0, limit: 1 })
  ).docs[0]
  // The newest announcements from /admin.
  const { docs: announcements } = await payload.find({
    collection: 'announcements',
    sort: '-publishedAt',
    depth: 0,
    limit: 3,
  })
  // The facts several pages share, such as the pricing rule (src/globals/SiteFacts.ts).
  const facts = await payload.findGlobal({ slug: 'site-facts', depth: 0 })

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 pb-16 pt-8 sm:gap-16 sm:px-6 sm:pt-12 lg:px-8">
      <Hero
        title={home?.title ?? SITE_NAME}
        text={home?.intro}
        image={imageFrom(picture)}
        actions={
          <>
            <ButtonLink
              href={clinic ? `/rooms/${clinic.slug}` : '/rooms'}
              size="lg"
              className="border-2 border-brand bg-brand text-ink hover:border-white hover:bg-white"
            >
              Study rooms
            </ButtonLink>
            <ButtonLink
              href="/about"
              size="lg"
              className="border-2 border-white bg-white text-ink hover:bg-yellow-tint"
            >
              How booking works
            </ButtonLink>
          </>
        }
      />

      {announcements.length > 0 && (
        <section aria-labelledby="announcements" className="grid gap-3">
          <h2 id="announcements" className="text-2xl">
            Announcements
          </h2>
          {announcements.map((announcement) => (
            <Notice key={announcement.id}>
              <p className="font-semibold">{announcement.title}</p>
              {announcement.message && <p>{announcement.message}</p>}
            </Notice>
          ))}
        </section>
      )}

      <section aria-labelledby="clinic" className="grid gap-block">
        <div className="framed grid content-start gap-4 p-6 offset-coral sm:p-8">
          <Badge tone="coral">Book a spot</Badge>
          <h2 id="clinic" className="text-2xl">
            Study rooms
          </h2>
          {clinic ? (
            <>
              <p className="font-semibold">
                {clinic.name} · {formatWhen(clinic)}
              </p>
              <p>{clinic.summary}</p>
              <ButtonLink
                href={`/clinics/${clinic.slug}`}
                className="w-full justify-center sm:w-fit"
              >
                Book a time slot
              </ButtonLink>
            </>
          ) : (
            <>
              <p className="font-semibold">New study rooms open soon</p>
              <p>
                When it opens, you can book a time slot here and bring your laptop or books to
                study.
              </p>
            </>
          )}
        </div>
        {facts.pricingRule && (
          <Notice>
            <p>{facts.pricingRule}</p>
          </Notice>
        )}
      </section>
    </div>
  )
}
