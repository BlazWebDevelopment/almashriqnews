'use client'

import Link from 'next/link'
import { useSaved } from '@/components/Bookmark'
import PageTitle from '@/components/PageTitle'
import { StoryRow } from '@/components/Stories'
import { getArticleById, type Article } from '@/data/articles'

export default function Saved() {
  const items = useSaved()
    .map(getArticleById)
    .filter((item): item is Article => !!item)
  return (
    <main className="wrap interior reading-list">
      <PageTitle title="Saved stories" kicker="On this device" />
      {items.length ? (
        items.map((article) => <StoryRow key={article.id} article={article} />)
      ) : (
        <div className="space-y-5">
          <p>Use the bookmark on a story to save it here for later.</p>
          <Link className="st-btn-cta" href="/">
            Browse headlines
          </Link>
        </div>
      )}
    </main>
  )
}
