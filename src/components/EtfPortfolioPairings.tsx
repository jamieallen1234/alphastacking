import Link from 'next/link'
import { formatEtfMetric } from '@/lib/etfPageFormat'
import { getEtfPairings } from '@/lib/getEtfPairings'
import { usEtfHubPath } from '@/lib/siteRegion'
import styles from './EtfPageTemplate.module.css'

export default async function EtfPortfolioPairings({ symbol, isCa }: { symbol: string; isCa: boolean }) {
  const pairings = await getEtfPairings(isCa ? 'ca' : 'us').catch(() => null)
  const comparison = pairings?.pairings[symbol]
  if (!comparison?.partners.length) return null

  return (
    <section className={styles.bodySection} aria-labelledby="portfolio-pairings">
      <h2 id="portfolio-pairings">Recommended portfolio pairings</h2>
      <p>
        {symbol} has a one-year beta of{' '}
        <strong>{formatEtfMetric(comparison.beta)}</strong>.
        {comparison.beta === 1
          ? ' These partners keep beta close to 1.00.'
          : ` These partners can bring it ${comparison.beta > 1 ? 'down' : 'up'} toward 1.00.`}
      </p>
      <div className={styles.similarEtfTableWrap}>
        <table className={`${styles.similarEtfTable} ${styles.pairingTable}`} aria-labelledby="portfolio-pairings">
          <thead>
            <tr>
              <th scope="col">Ticker</th>
              <th scope="col">Name</th>
              <th scope="col">Score</th>
              <th scope="col">Correlation (1Y)</th>
              <th scope="col">Beta</th>
            </tr>
          </thead>
          <tbody>
            {comparison.partners.map(partner => {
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
