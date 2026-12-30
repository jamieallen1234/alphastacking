import Link from 'next/link'
import { formatEtfMetric } from '@/lib/etfPageFormat'
import { getEtfPairings } from '@/lib/getEtfPairings'
import { usEtfHubPath } from '@/lib/siteRegion'
import styles from './EtfPageTemplate.module.css'

export default async function EtfPortfolioPairings({ symbol, isCa }: { symbol: string; isCa: boolean }) {
  const pairings = await getEtfPairings(isCa ? 'ca' : 'us').catch(() => null)
  const partners = pairings?.[symbol]
  if (!partners?.length) return null

  return (
    <section className={styles.bodySection} aria-labelledby="portfolio-pairings">
      <h2 id="portfolio-pairings">Recommended portfolio pairings</h2>
      <div className={styles.similarEtfTableWrap}>
        <table className={`${styles.similarEtfTable} ${styles.pairingTable}`} aria-labelledby="portfolio-pairings">
          <thead>
            <tr>
              <th scope="col">Ticker</th>
              <th scope="col">Name</th>
              <th scope="col">Score</th>
              <th scope="col">Correlation (1Y)</th>
              <th scope="col">Beta vs {isCa ? 'XSP.TO' : 'SPY'} (1Y)</th>
            </tr>
          </thead>
          <tbody>
            {partners.map(partner => {
              const base = partner.universe === 'ca' ? '/ca/etfs' : usEtfHubPath(isCa)
              return (
                <tr key={partner.slug}>
                  <td><Link href={`${base}/${partner.slug}`} prefetch={false}>{partner.ticker}</Link></td>
                  <td>{partner.name}</td>
                  <td><strong>{partner.grade}</strong></td>
                  <td>{formatEtfMetric(partner.correlation)}</td>
                  <td>{formatEtfMetric(partner.beta)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
