'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { company, sections, topics } from '@/lib/navigation'
import { longDate } from '@/lib/time'
import Icon from './Icon'
import Logo from './Logo'

export function SearchForm({ query = '' }: { query?: string }) {
  return (
    <form role="search" action="/search" className="search-form">
      <Icon name="search" />
      <input
        type="search"
        name="q"
        required
        defaultValue={query}
        aria-label="Search articles"
        placeholder="Search stories, topics and more"
      />
      <button type="submit" className="st-btn-cta">
        Search
      </button>
    </form>
  )
}

export function Topics() {
  return (
    <div className="flex flex-wrap gap-2">
      {topics.map((topic) => (
        <Link className="st-chip" key={topic} href={`/search?q=${encodeURIComponent(topic)}`}>
          {topic}
        </Link>
      ))}
    </div>
  )
}

export default function Header() {
  const pathname = usePathname()
  const [today, setToday] = useState('')
  const menu = useRef<HTMLDialogElement>(null)
  const search = useRef<HTMLDialogElement>(null)
  const nav = useRef<HTMLElement>(null)

  useEffect(() => {
    setToday(longDate())
  }, [])
  useEffect(() => {
    const current = nav.current?.querySelector<HTMLElement>('[aria-current]')
    if (current && nav.current) {
      nav.current.scrollLeft =
        current.offsetLeft - (nav.current.clientWidth - current.offsetWidth) / 2
    }
  }, [pathname])

  function dismiss(event: React.MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget || (event.target as Element).closest('a')) {
      event.currentTarget.close()
    }
  }

  return (
    <header className="site-header">
      <div className="wrap masthead">
        <div className="tools">
          <button aria-label="Open menu" onClick={() => menu.current?.showModal()}>
            <Icon name="menu" size={23} />
          </button>
          <span className="dateline">{today}</span>
        </div>
        <Logo />
        <div className="tools">
          <button
            aria-label="Search"
            onClick={() => {
              search.current?.showModal()
              search.current?.querySelector('input')?.focus()
            }}
          >
            <Icon name="search" size={22} />
          </button>
          <Link
            href="/saved"
            aria-label="Saved stories"
            title="Saved stories"
            className="saved-link"
          >
            <Icon name="bookmark" size={21} />
          </Link>
          <a href="#newsletter" className="st-btn-cta subscribe">
            <Icon name="mail" size={17} />
            Subscribe
          </a>
        </div>
      </div>
      <div className="nav-bar">
        <nav ref={nav} aria-label="Sections">
          {sections.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}>
              {href === '/live' && <span className="live-dot" />}
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <dialog ref={menu} className="drawer" aria-label="Site menu" onClick={dismiss}>
        <div>
          <div className="flex items-center justify-between">
            <Logo />
            <button onClick={() => menu.current?.close()} aria-label="Close menu">
              <Icon name="close" />
            </button>
          </div>
          <nav aria-label="All pages">
            <Link href="/latest">Latest news</Link>
            <Link href="/saved">
              Saved stories <Icon name="bookmark" size={18} />
            </Link>
            {sections.map(({ href, label }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap gap-5 text-sm">
            {company.map(({ href, label }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </div>
          <a href="#newsletter" className="st-btn-cta mt-7">
            Subscribe
          </a>
        </div>
      </dialog>
      <dialog ref={search} className="search-dialog" aria-label="Search" onClick={dismiss}>
        <div>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl">Search</h2>
            <button aria-label="Close search" onClick={() => search.current?.close()}>
              <Icon name="close" />
            </button>
          </div>
          <SearchForm />
          <p className="mb-3 mt-6 text-sm font-semibold">Popular searches</p>
          <Topics />
        </div>
      </dialog>
    </header>
  )
}
