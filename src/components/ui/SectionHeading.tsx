import type { ReactNode } from 'react'
import Reveal from './Reveal'

type Props = { index: string; eyebrow: string; title: ReactNode; intro?: ReactNode; id?: string }

export default function SectionHeading({ index, eyebrow, title, intro, id }: Props) {
  return (
    <Reveal className="mb-12 lg:mb-16">
      <div className="mb-5 flex items-center gap-4">
        <span className="label text-accent!">{index}</span>
        <span className="h-px w-10 bg-accent/60" aria-hidden />
        <span className="label">{eyebrow}</span>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16">
        <h2 id={id} className="text-4xl font-semibold uppercase tracking-tight text-ink sm:text-5xl lg:text-6xl">
          {title}
        </h2>
        {intro && <p className="max-w-xl text-base text-mute lg:pb-1.5 lg:text-[1.0625rem]">{intro}</p>}
      </div>
    </Reveal>
  )
}
