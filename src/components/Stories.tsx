import Link from 'next/link'
import { getArticleImageSrc, getArticleSlug, type Article } from '@/data/articles'
import { articleDateline } from '@/lib/time'
import { shortByline } from './ArticleMeta'
import Bookmark from './Bookmark'
import SectionHeading from './SectionHeading'
import Icon from './Icon'

export function storyUrl(article: Article) {
  return `/article/${getArticleSlug(article)}`
}

function Photo({ article, lead }: { article: Article; lead?: boolean }) {
  const src = getArticleImageSrc(lead ? article.leadImage ?? article.image : article.image)
  return src ? (
    <div className="photo">
      <img src={src} alt="" loading={lead ? 'eager' : 'lazy'} />
    </div>
  ) : null
}

function Detail({ article }: { article: Article }) {
  return (
    <div className="detail">
      <span className="section-label">{article.category}</span>
      {article.date && (
        <time dateTime={article.date}>
          {new Date(article.date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            timeZone: 'UTC',
          })}
        </time>
      )}
    </div>
  )
}

export function Lead({ article }: { article: Article }) {
  return (
    <article className="lead">
      <Link href={storyUrl(article)}>
        <Photo article={article} lead />
        <div className="lead-copy">
          <span className="section-label">{article.category}</span>
          <h1 className="headline">{article.shortTitle ?? article.title}</h1>
          <div className="lead-meta">
            <span>
              By <strong>{shortByline(article.byline)}</strong>
            </span>
            {article.date && (
              <time dateTime={article.date}>
                <Icon name="clock" size={15} />
                {articleDateline(article.date)}
              </time>
            )}
          </div>
        </div>
      </Link>
      <Bookmark id={article.id} />
    </article>
  )
}

export function StoryCard({ article }: { article: Article }) {
  return (
    <article className="story-card">
      <Link href={storyUrl(article)}>
        <Photo article={article} />
        <Detail article={article} />
        <h3 className="headline">{article.shortTitle ?? article.title}</h3>
      </Link>
      <Bookmark id={article.id} />
    </article>
  )
}

export function StoryRow({ article, compact = false }: { article: Article; compact?: boolean }) {
  return (
    <article className={compact ? 'wire-story' : 'story-row'}>
      <Link href={storyUrl(article)}>
        <div className="min-w-0">
          <Detail article={article} />
          <h3 className="headline">
            {compact ? (article.shortTitle ?? article.title) : article.title}
          </h3>
          {!compact && <p className="st-deck line-clamp-2">{article.summary}</p>}
        </div>
        <Photo article={article} />
      </Link>
      {!compact && <Bookmark id={article.id} />}
    </article>
  )
}

export function Ranking({ items }: { items: Article[] }) {
  return (
    <section>
      <SectionHeading title="Most Read" />
      <ol className="ranking">
        {items.map((article, index) => (
          <li key={article.id}>
            <Link href={storyUrl(article)}>
              <span>0{index + 1}</span>
              <h3 className="headline">{article.shortTitle ?? article.title}</h3>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}
