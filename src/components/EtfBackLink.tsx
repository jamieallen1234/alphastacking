'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

export default function EtfBackLink({ hubHref, className }: { hubHref: string; className: string }) {
  const from = useSearchParams().get('from')
  // Only allow a local portfolio detail page and a known section as a return destination.
  const portfolio = from && /^\/(?:ca\/)?portfolios\/[a-z0-9-]+#(?:holding-[A-Z0-9.-]+|chart-notes)$/.test(from)
  return (
    <Link href={portfolio ? from : hubHref} className={className}>
      {portfolio ? '← Portfolio' : '← ETFs'}
    </Link>
  )
}
