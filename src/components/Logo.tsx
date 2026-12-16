import Link from 'next/link'
import { SITE_NAME } from '@/lib/brand'

export default function Logo() {
  return (
    <Link href="/" className="brand" aria-label={`${SITE_NAME} home`}>
      <img src="/logo.svg" width="48" height="48" alt="" />
      <img className="st-wordmark" src="/wordmark.svg" alt={SITE_NAME} />
    </Link>
  )
}
