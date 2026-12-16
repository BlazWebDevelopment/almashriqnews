import Link from 'next/link'
import {
  articles,
  getArticlesBySection,
  getArticleImageSrc,
  latestArticles,
  type Article,
} from '@/data/articles'
import PageTitle from './PageTitle'
import ArticleMeta from './ArticleMeta'
import { Ranking, StoryRow, storyUrl } from './Stories'
import Bookmark from './Bookmark'

interface SectionPageProps {
  section: Article['section'] | 'latest'
  title: string
  kicker?: string
}

export default function SectionPage({ section, title, kicker }: SectionPageProps) {
  const feed = section === 'latest' ? latestArticles : getArticlesBySection(section)
  const [first, ...rest] = feed
  const image = getArticleImageSrc(first?.image)
  return (
    <main className="wrap interior">
      <PageTitle title={title} kicker={kicker} />
      {first ? (
        <>
          <article className="section-lead">
            <Link href={storyUrl(first)}>
              {image && (
                <div className="photo">
                  <img src={image} alt="" />
                </div>
              )}
              <div className="section-copy">
                <span className="section-label">{first.category}</span>
                <h2 className="headline">{first.title}</h2>
                <p className="st-deck">{first.summary}</p>
                <ArticleMeta article={first} />
              </div>
            </Link>
            <Bookmark id={first.id} />
          </article>
          <div className="front-grid">
            <section aria-label="More stories">
              {rest.map((item) => (
                <StoryRow key={item.id} article={item} />
              ))}
            </section>
            <Ranking items={articles.filter((a) => !feed.slice(0, 5).includes(a)).slice(0, 5)} />
          </div>
        </>
      ) : (
        <p>No stories filed in this section yet.</p>
      )}
    </main>
  )
}
