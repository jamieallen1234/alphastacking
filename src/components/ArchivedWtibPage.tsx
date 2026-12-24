import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { pairedAlternates } from '@/lib/seoAlternates'
import styles from './EtfPageTemplate.module.css'

const title = 'WTIB - USCF Oil Plus Bitcoin Strategy Fund'
const closureNotice = 'https://www.sec.gov/Archives/edgar/data/1597389/000207187626000237/i26410_etfwtib-497.htm'

export function archivedWtibMetadata(edition: 'us' | 'ca') {
  return {
    title: `${title} (Closed)`,
    description: 'Archive for the USCF Oil Plus Bitcoin Strategy Fund. WTIB stopped trading on NYSE Arca in November 2026.',
    alternates: pairedAlternates('/us-etfs/wtib', '/ca/us-etfs/wtib', edition),
  }
}

export default function ArchivedWtibPage({ hubBase }: { hubBase: '/us-etfs' | '/ca/us-etfs' }) {
  return (
    <main className={styles.main}>
      <Nav />
      <section className={styles.section}>
        <Link href={hubBase} className={styles.back}>← ETFs</Link>
        <div className={styles.badgeRow}>
          <span className={styles.badge}>Closed fund archive</span>
        </div>
        <h1 className={styles.heading}>{title}</h1>
        <p className={styles.lede}>
          WTIB stopped trading on NYSE Arca before the market opened on November 6, 2026. USCF scheduled liquidation and cash distributions to remaining shareholders for on or about November 13, 2026.
        </p>
        <div className={styles.bodySection}>
          <h2>Former strategy</h2>
          <p>
            The fund sought roughly 100% notional exposure to crude oil and 100% to bitcoin, using futures and exchange-traded products.
          </p>
          <p><a href={closureNotice}>Read the SEC liquidation notice</a></p>
        </div>
      </section>
      <Footer />
    </main>
  )
}
