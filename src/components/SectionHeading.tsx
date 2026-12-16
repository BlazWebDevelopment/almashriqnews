import Link from 'next/link'
import Icon from './Icon'

export default function SectionHeading({
  title,
  href,
  children,
}: {
  title: string
  href?: string
  children?: React.ReactNode
}) {
  return (
    <div className="section-heading">
      <h2>{title}</h2>
      {href && (
        <Link href={href}>
          View all <Icon name="arrow" size={16} />
        </Link>
      )}
      {children}
    </div>
  )
}
