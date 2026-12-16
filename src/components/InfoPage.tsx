import Link from 'next/link'
import { company } from '@/lib/navigation'
import PageTitle from '@/components/PageTitle'

interface InfoPageProps {
  title: string
  kicker?: string
  updated?: string
  intro?: string
  children: React.ReactNode
}

export default function InfoPage({ title, kicker, updated, intro, children }: InfoPageProps) {
  return (
    <main className="wrap interior info-layout">
      <nav aria-label="About the publication">
        {company.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            aria-current={href === `/${kicker?.toLowerCase()}` ? 'page' : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      <article>
        <PageTitle
          title={title}
          kicker={kicker}
          meta={updated ? `Last updated ${updated}` : undefined}
          intro={intro}
        />
        <div className="info-content">{children}</div>
      </article>
    </main>
  )
}
