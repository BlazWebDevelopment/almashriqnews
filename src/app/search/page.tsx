import { SearchForm, Topics } from '@/components/Header'
import PageTitle from '@/components/PageTitle'
import SectionHeading from '@/components/SectionHeading'
import { Ranking, StoryRow } from '@/components/Stories'
import { articles, searchArticles } from '@/data/articles'

export default function SearchPage({ searchParams }: { searchParams: { q?: string | string[] } }) {
  const query = (Array.isArray(searchParams.q) ? searchParams.q[0] : searchParams.q)?.trim() || ''
  const results = query ? searchArticles(query) : articles.slice(0, 6)
  return (
    <main className="wrap interior">
      <PageTitle title="Search" />
      <div className="front-grid">
        <section>
          <SearchForm key={query} query={query} />
          <h2 className="results-title">
            {query
              ? `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${query}”`
              : 'Latest stories'}
          </h2>
          {!results.length && <p>Check the spelling or try another topic.</p>}
          {results.map((item) => (
            <StoryRow key={item.id} article={item} />
          ))}
        </section>
        <aside className="space-y-10">
          <section>
            <SectionHeading title="Popular Searches" />
            <Topics />
          </section>
          <Ranking items={articles.slice(6, 11)} />
        </aside>
      </div>
    </main>
  )
}
