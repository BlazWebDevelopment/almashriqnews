import Link from 'next/link'
import { SITE_NAME } from '@/lib/brand'
import { sections, company } from '@/lib/navigation'
import Logo from './Logo'
import NewsletterForm from './NewsletterForm'

export default function Footer() {
  return (
    <footer>
      <section className="briefing" id="newsletter">
        <div className="wrap">
          <div>
            <h2>Morning Briefing</h2>
            <p>Five headlines to start your day, every weekday morning.</p>
          </div>
          <NewsletterForm />
        </div>
      </section>
      <div className="wrap footer-links">
        <Logo />
        <nav aria-label="Footer">
          {sections.slice(1).map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
          <Link href="/search">Search</Link>
        </nav>
        <div>
          <span>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </span>
          {company.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}
