'use client'

import { useRef } from 'react'
import Icon from './Icon'
import SectionHeading from './SectionHeading'

export default function Picks({ children }: { children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null)

  function slide(direction: number) {
    const row = track.current
    if (!row) return
    const end = row.scrollWidth - row.clientWidth
    const step =
      row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left
    const next = row.scrollLeft + direction * step
    row.scrollTo({ left: next > end + 1 ? 0 : next < -1 ? end : next })
  }

  return (
    <section className="picks">
      <SectionHeading title="Editor’s Picks">
        <div className="controls">
          <button aria-label="Previous picks" onClick={() => slide(-1)}>
            <Icon name="left" size={16} />
          </button>
          <button aria-label="Next picks" onClick={() => slide(1)}>
            <Icon name="right" size={16} />
          </button>
        </div>
      </SectionHeading>
      <div ref={track} className="pick-track">
        {children}
      </div>
    </section>
  )
}
