// What this is: the big opening of the home page: a short line above the title (the tagline), the
// title, one or two sentences, the main actions and a circular photo underneath.
import Image from 'next/image'
import type { ReactNode } from 'react'

const TAGLINE = 'Quiet study spaces and tailored tutoring in Ghent · a site by team 28'

type HeroProps = {
  title: string
  text?: string | null
  actions?: ReactNode
  image?: { src: string; alt: string; width: number; height: number } | null
}

export function Hero({ title, text, actions, image }: HeroProps) {
  return (
    <section className="grid justify-items-center gap-8 rounded-panel bg-ink px-6 py-10 text-center text-white sm:px-10 sm:py-14 lg:gap-10 lg:px-16 lg:py-16">
      <div className="grid justify-items-center gap-5">
        <p className="text-sm font-bold tracking-[0.1em] text-yellow-tint uppercase">{TAGLINE}</p>
        <h1 className="max-w-[16ch] text-4xl text-white">{title}</h1>
        {text && <p className="max-w-[52ch] text-lg text-white/85">{text}</p>}
        {actions && (
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">{actions}</div>
        )}
      </div>

      {image && (
        <div className="relative aspect-square w-64 overflow-hidden rounded-full border-4 border-brand sm:w-80 lg:w-96">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 24rem, (min-width: 640px) 20rem, 16rem"
            className="object-cover"
          />
        </div>
      )}
    </section>
  )
}
