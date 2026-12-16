import Link from 'next/link'
import {
  articles,
  getArticleById,
  getArticlesBySection,
  latestArticles,
  type Article,
} from '@/data/articles'
import { sections } from '@/lib/navigation'
import { shortByline } from '@/components/ArticleMeta'
import Picks from '@/components/Picks'
import SectionHeading from '@/components/SectionHeading'
import { Lead, Ranking, StoryCard, StoryRow, storyUrl } from '@/components/Stories'

// The lead and picks are pinned independently of the chronological wire.
const lead = getArticleById('98437374') ?? articles[0]
const picks = [
  '98437371',
  '98437373',
  '98437375',
  '98437372',
  '98437376',
  '98437377',
  '98437378',
  '98437379',
]
  .map(getArticleById)
  .filter((item): item is Article => !!item)

export default function Home() {
  const wire = latestArticles.filter((item) => item !== lead && !picks.includes(item))
  const latest = wire
    .filter((item) => item.section !== 'live' && item.section !== 'opinion')
    .slice(0, 4)
  const headlines = wire
    .filter((item) => !latest.includes(item) && item.section !== 'opinion')
    .slice(0, 4)
  const displayed = new Set([lead, ...latest, ...headlines, ...picks])
  return (
    <main className="wrap front">
      <div className="front-grid">
        <Lead article={lead} />
        <section className="wire">
          <SectionHeading title="Latest News" href="/latest" />
          {latest.map((item) => (
            <StoryRow key={item.id} article={item} compact />
          ))}
        </section>
      </div>
      <Picks>
        {picks.map((item) => (
          <StoryCard key={item.id} article={item} />
        ))}
      </Picks>
      <div className="front-grid more">
        <section>
          <SectionHeading title="More Headlines" href="/hot" />
          {headlines.map((item) => (
            <StoryRow key={item.id} article={item} />
          ))}
        </section>
        <Ranking items={articles.slice(0, 5)} />
      </div>
      <section className="opinions">
        <SectionHeading title="Opinion" href="/opinion" />
        <div>
          {getArticlesBySection('opinion')
            .slice(0, 3)
            .map((item) => (
              <Link key={item.id} href={storyUrl(item)}>
                <span className="section-label">{shortByline(item.byline)}</span>
                <h3 className="headline">{item.title}</h3>
              </Link>
            ))}
        </div>
      </section>
      <div className="desks">
        {sections
          .filter(({ href }) => ['/finance', '/tech', '/sports', '/culture'].includes(href))
          .map(({ href, label }) => {
            const [first, ...others] = getArticlesBySection(href.slice(1))
              .filter((a) => !displayed.has(a))
              .slice(0, 3)
            if (!first) return null
            return (
              <section key={href}>
                <SectionHeading title={label} href={href} />
                <StoryCard article={first} />
                {others.map((item) => (
                  <Link key={item.id} href={storyUrl(item)}>
                    <h3 className="headline">{item.title}</h3>
                  </Link>
                ))}
              </section>
            )
          })}
      </div>
    </main>
  )
}
