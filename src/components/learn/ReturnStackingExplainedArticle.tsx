import Link from 'next/link'
import { portfoliosPath, learnPath, usEtfHubPath } from '@/lib/siteRegion'
import { WHY_ALPHA_STACKING_SLUG, learnArticlePath } from '@/lib/learnArticles'
import styles from './LearnArticle.module.css'

export default function ReturnStackingExplainedArticle({ edition }: { edition: 'us' | 'ca' }) {
  const isCa = edition === 'ca'
  const portfoliosHref = portfoliosPath(isCa)
  const learnHref = learnPath(isCa)
  const etfHref = usEtfHubPath(isCa)
  const rsstHref = isCa ? '/ca/us-etfs/rsst' : '/us-etfs/rsst'
  const rssbHref = isCa ? '/ca/us-etfs/rssb' : '/us-etfs/rssb'
  const ntsxHref = isCa ? '/ca/us-etfs/ntsx' : '/us-etfs/ntsx'
  const alphaComparisonHref = learnArticlePath(isCa, WHY_ALPHA_STACKING_SLUG)

  return (
    <article className={styles.article}>
      <header>
        <div className={styles.headerRow}>
          <span className={styles.eyebrow}>Concepts</span>
          <span className={styles.readTime}>~5 min read</span>
        </div>
        <h1 className={styles.title}>What is return stacking?</h1>
        <p className={styles.deck}>
          Return stacking uses leverage to layer a second investment exposure onto the money already
          invested in the first. In some ETFs, $100 can give you $100 of stock exposure plus another
          $100 of exposure to bonds or managed futures.
        </p>
      </header>

      <section className={styles.section} aria-labelledby="etf-examples">
        <h2 id="etf-examples" className={styles.sectionTitle}>
          What $100 buys in a return stacked ETF
        </h2>
        <table className={styles.comparisonTable} aria-labelledby="etf-examples">
          <thead>
            <tr>
              <th scope="col">ETF</th>
              <th scope="col">Target exposure</th>
              <th scope="col">What can go wrong</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row"><Link href={rsstHref} className={styles.inlineLink}>RSST</Link></th>
              <td>$100 U.S. stocks + $100 managed futures</td>
              <td>Repeated reversals can cause losses in the trend-following strategy.</td>
            </tr>
            <tr>
              <th scope="row"><Link href={rssbHref} className={styles.inlineLink}>RSSB</Link></th>
              <td>$100 global stocks + $100 U.S. Treasuries</td>
              <td>Stocks and bonds can fall together.</td>
            </tr>
            <tr>
              <th scope="row"><Link href={ntsxHref} className={styles.inlineLink}>NTSX</Link></th>
              <td>$90 U.S. stocks + $60 U.S. Treasury futures</td>
              <td>Rising yields can hurt the Treasury sleeve during a stock selloff.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className={styles.section} aria-labelledby="s2">
        <h2 id="s2" className={styles.sectionTitle}>
          How return stacked ETFs work
        </h2>
        <p className={styles.body}>
          A return stacked ETF commonly uses futures or swaps to add exposure. Futures contracts
          require only part of the amount they control, called the notional value, to be posted as
          collateral. That lets one fund carry both stock exposure and an overlay.
        </p>
        <p className={styles.body}>
          You can also combine separate funds, such as a leveraged equity ETF and a managed futures
          ETF. With separate funds, you choose the weights, track your total stock exposure, and
          handle rebalancing and any resulting taxes.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="s4">
        <h2 id="s4" className={styles.sectionTitle}>
          What return stacking costs
        </h2>
        <p className={styles.body}>
          The overlay has to earn more than its all-in drag. That can include the fund expense ratio,
          futures roll and transaction costs, and the financing embedded in the derivative position.
          When short-term rates are high, the hurdle for a stacked sleeve can be higher than investors
          expect.
        </p>
        <p className={styles.body}>
          A simple hypothetical makes the point. If a $10,000 portfolio carries a 100% overlay and
          that sleeve loses 3% after its costs, it subtracts roughly $300 in addition to the core
          portfolio&apos;s result. The core may still be positive, but the stacked portfolio can lag it.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="s5">
        <h2 id="s5" className={styles.sectionTitle}>
          When it fails
        </h2>
        <p className={styles.body}>
          It fails when both sleeves lose at the same time. In 2022, stocks and bonds both fell
          hard. A fund holding both via return stacking lost on both sides and still paid borrowing
          costs on top.
        </p>
        <p className={styles.body}>
          It also fails when the second sleeve does not earn enough to cover the cost of leverage.
          If managed futures returns 3% and borrowing costs 5%, that sleeve is losing you 2% per
          year before anything else. At $10,000 that is $200 per year in the wrong direction.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="s6">
        <h2 id="s6" className={styles.sectionTitle}>
          Return stacking vs. alpha stacking
        </h2>
        <p className={styles.body}>
          Return stacking is just the mechanism: hold two things on one dollar. It does not say
          which two things to pick. You could stack something that moves with stocks, which mostly
          just adds risk. Or you could stack something that tends to earn when stocks do not.
        </p>
        <p className={styles.body}>
          Alpha stacking is more selective. Every sleeve must have a credible case for generating
          real returns on its own, not just diversifying or reducing volatility. A sleeve that
          lowers risk but earns nothing does not clear the bar.
        </p>
        <p className={styles.body}>
          The portfolio is sized to keep total equity sensitivity near 1.0 and to limit drawdowns
          across multiple market cycles. Full participation in bull markets, shallower holes in
          bear markets.
        </p>
        <p className={styles.body}>
          <Link href={alphaComparisonHref} className={styles.inlineLink}>
            Compare return stacking and alpha stacking
          </Link>{' '}
          to see how that distinction changes portfolio construction.
        </p>
      </section>

      <div className={styles.ctaRow}>
        <Link href={portfoliosHref} className={styles.cta}>
          Browse model portfolios →
        </Link>
        <Link href={etfHref} className={styles.cta}>
          Explore return stacking ETFs →
        </Link>
      </div>

      <Link href={learnHref} className={styles.back}>
        ← All Learn articles
      </Link>

      <p className={styles.legal}>
        Educational content only; not investment advice, not a recommendation to buy or sell any
        security. Past performance does not guarantee future results. Leveraged and alternative
        funds involve substantial risk.
      </p>
    </article>
  )
}
