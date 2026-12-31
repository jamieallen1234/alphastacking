import Link from 'next/link'
import { portfoliosPath, learnPath, usEtfHubPath, portfolioBuilderPath } from '@/lib/siteRegion'
import { WHAT_IS_ALPHA_SLUG, learnArticlePath } from '@/lib/learnArticles'
import { caAlphaStackHoldings, usAdvancedHoldings, weightedBeta } from '@/lib/presets'
import styles from './LearnArticle.module.css'

export default function HowToBuildAlphaStackingArticle({ edition }: { edition: 'us' | 'ca' }) {
  const isCa = edition === 'ca'
  const portfoliosHref = portfoliosPath(isCa)
  const learnHref = learnPath(isCa)
  const builderHref = portfolioBuilderPath(isCa)
  const etfHref = isCa ? '/ca/etfs' : usEtfHubPath(false)
  const holdings = isCa ? caAlphaStackHoldings : usAdvancedHoldings
  const modelName = isCa ? 'Canadian Alpha Stack' : 'US Alpha Stack'
  const modelSlug = isCa ? 'ca-alpha-stack' : 'us-advanced'
  const currency = isCa ? 'C$' : '$'
  const definitionsHref = `${learnArticlePath(isCa, WHAT_IS_ALPHA_SLUG)}#s3`

  return (
    <article className={styles.article}>
      <header>
        <div className={styles.headerRow}>
          <span className={styles.eyebrow}>Portfolio construction</span>
          <span className={styles.readTime}>~6 min read</span>
        </div>
        <h1 className={styles.title}>How to build an alpha stacking portfolio{isCa && ' in Canada'}</h1>
        <p className={styles.deck}>
          {isCa
            ? 'Start with C$10,000 and five Canadian-listed ETFs. See how U.S. stocks, global macro and market-neutral equity contribute to portfolio beta in Canadian dollars.'
            : 'Start with $10,000 and eight ETFs. See how much equity exposure you get from leveraged funds and how much capital is left for other strategies.'}
        </p>
      </header>

      <section className={styles.section} aria-labelledby="s1">
        <h2 id="s1" className={styles.sectionTitle}>
          What you&apos;re solving for
        </h2>
        <p className={styles.body}>
          A standard index portfolio bets on one thing: broad equity markets go up over time.
          That&apos;s a well-supported bet. The problem isn&apos;t the equity allocation — it&apos;s that the
          portfolio has no other return sleeve. In 2000–2002, in 2008, in 2022, equity took years to
          recover.
        </p>
        <p className={styles.body}>
          This is where alternative strategies earn their place. Managed futures trend-follow across
          asset classes — they made money in 2022 precisely because rising rates and falling equities
          produced clean, persistent trends to capture. Long/short equity strategies can profit from
          dispersion: stocks diverging from each other, winners pulling away from losers, regardless of
          which direction the index goes. Global macro funds can be positioned for the rate or currency
          moves that are causing the equity drawdown in the first place. None of these need equities to
          go up to generate returns.
        </p>
        <p className={styles.body}>
          Stacking these on top of an equity core isn&apos;t just diversification. It&apos;s owning return
          sources that are structurally likely to be working when equity isn&apos;t — which is what
          actually produces alpha over a full cycle, not just lower volatility.
        </p>
        <p className={styles.body}>
          For plain-language definitions of <strong>beta</strong>, <strong>stacking</strong>, and related terms, see{' '}
          <Link href={definitionsHref} className={styles.inlineLink}>
            Definitions in &ldquo;What is alpha stacking&rdquo;
          </Link>
          .
        </p>
      </section>

      <section className={styles.section} aria-labelledby="s2">
        <h2 id="s2" className={styles.sectionTitle}>
          The four building blocks
        </h2>
        <p className={styles.body}>
          A portfolio can combine these four strategies in different proportions.
        </p>
        <div className={styles.principles}>
          <div className={styles.principle}>
            <span className={styles.principleLabel}>1. Equity: the core sleeve</span>
            <p className={styles.principleText}>
              Equity beta drives the majority of long-run return. In leveraged alpha stacks the equity
              sleeve is often a 2&times; or 3&times; leveraged ETF (SSO, UPRO, SPXL), sized smaller so the
              portfolio still behaves roughly like owning the S&amp;P 500. In non-leveraged builds, it&apos;s
              SPY, QQQ, or a factor ETF like AVUV or SPMO.
            </p>
          </div>
          <div className={styles.principle}>
            <span className={styles.principleLabel}>2. Trend-following: the recession environment sleeve</span>
            <p className={styles.principleText}>
              Managed futures funds (DBMF, KMLM, MATE) trend-follow across equities, bonds,
              currencies, and commodities. In a sustained equity decline, falling rates and rising
              volatility can create trends that managed futures capture. A sudden reversal can
              erase those gains before the fund adjusts its positions.
            </p>
          </div>
          <div className={styles.principle}>
            <span className={styles.principleLabel}>3. Long/short equity: the dispersion play</span>
            <p className={styles.principleText}>
              Long/short equity funds (CLSE, ORR) hold long positions in stocks they like and short
              positions in stocks they don&apos;t. Their returns depend less on market direction and
              more on whether good stocks beat bad ones. In the choppy/sideways environment — where the index
              goes nowhere — a strong long/short fund can still compound.
            </p>
          </div>
          <div className={styles.principle}>
            <span className={styles.principleLabel}>4. Macro &amp; alternatives: the environment diversifier</span>
            <p className={styles.principleText}>
              Systematic macro (HFGM), style premia (FLSP), and merger arbitrage (MRGR) each have
              return profiles with low correlation to the other sleeves. Merger arb earns when deal
              spreads tighten, independent of market direction. Style premia exploit persistent
              factors across many markets. These sleeves earn in environments the others don&apos;t
              cover.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="s3">
        <h2 id="s3" className={styles.sectionTitle}>
          How the sleeves fit together
        </h2>
        <p className={styles.body}>
          <Link href={definitionsHref} className={styles.inlineLink}>Beta</Link> measures how sensitive
          a fund is to changes in a market benchmark. A beta of 1 means the fund tends to move
          about 1% for every 1% move in the benchmark. To estimate portfolio beta, multiply
          each fund’s beta by its share of the portfolio and add the results.
        </p>
        <p className={styles.body}>
          {isCa
            ? 'A 35% position in USSL.TO with a beta of 1.25 contributes 0.35 × 1.25 = 0.4375. You trade it in Canadian dollars, but its U.S. holdings still expose you to currency moves.'
            : 'A 12.5% position in SSO with a beta of 2 contributes 0.125 × 2 = 0.25. A 7.5% position in UPRO adds 0.075 × 3 = 0.225. Together they use 20% of the capital and contribute 0.475 to beta.'}
        </p>
      </section>

      <section className={styles.section} aria-labelledby="s4">
        <h2 id="s4" className={styles.sectionTitle}>
          A {currency}10,000 example with {modelName}
        </h2>
        <p className={styles.body}>
          The <Link href={`${portfoliosHref}/${modelSlug}`} className={styles.inlineLink}>{modelName}</Link>{' '}
          model uses the target weights and beta estimates below.
        </p>
        <div className={styles.allocationTable}>
          <table className={styles.comparisonTable} aria-labelledby="s4">
            <thead>
              <tr>
                <th scope="col">ETF</th>
                <th scope="col">Weight</th>
                <th scope="col">Amount</th>
                <th scope="col">Beta</th>
                <th scope="col">Beta contribution</th>
              </tr>
            </thead>
            <tbody>
              {holdings.map(({ ticker, weightPct, beta }) => (
                <tr key={ticker}>
                  <th scope="row">{ticker}</th>
                  <td>{weightPct}%</td>
                  <td>{currency}{(weightPct * 100).toLocaleString('en-US')}</td>
                  <td>{beta.toFixed(2)}</td>
                  <td>{(weightPct * beta / 100).toFixed(4)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Total</th>
                <td>100%</td>
                <td>{currency}10,000</td>
                <td />
                <td><strong>{weightedBeta(holdings).toFixed(5)}</strong></td>
              </tr>
            </tfoot>
          </table>
        </div>
        <p className={styles.body}>
          {isCa
            ? 'USSL.TO, QQQL.TO and FINN.NE put 70% of the capital in equities. DGLM.TO trades across markets and PFMN.TO pairs long and short stock positions. A trend reversal can hurt DGLM.TO, and PFMN.TO can lose money when its short positions outperform its long positions. Compare the portfolio with XSP.TO in Canadian dollars. XSP.TO hedges currency exposure, so exchange rates can affect the gap between the two returns.'
            : 'ORR takes long and short stock positions. MATE adds trend following and RSSY adds futures carry. The daily resets in SSO and UPRO can compound losses in a volatile market. Annual rebalancing restores the weights, but the funds’ betas can change between reviews.'}
        </p>
        <p className={styles.body}>
          Use the <Link href={builderHref} className={styles.inlineLink}>portfolio builder</Link>{' '}
          to compare the mix with {isCa ? 'XSP.TO' : 'SPY'}. Check the largest peak-to-trough loss
          alongside the total return.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="s5">
        <h2 id="s5" className={styles.sectionTitle}>
          Alpha stacking vs the index
        </h2>
        <p className={styles.body}>
          Neither choice dominates every situation. The split is mostly horizon and how much complexity
          you will run.
        </p>
        <div className={styles.principles}>
          <div className={styles.principle}>
            <span className={styles.principleLabel}>Alpha stacking earns across environments</span>
            <p className={styles.principleText}>
              An index fund needs stocks to go up. Alpha stacking carries sleeves that can earn
              when they don&apos;t. In 2022, when the S&amp;P 500 fell 18% and bonds fell 13%,
              managed futures ETFs gained about 20% to 30%. In the lost decade from 2000 to 2010, systematic macro
              and long/short outperformed. A multi-sleeve portfolio doesn&apos;t need any single
              environment to cooperate.
            </p>
          </div>
          <div className={styles.principle}>
            <span className={styles.principleLabel}>Index funds win on simplicity</span>
            <p className={styles.principleText}>
              A plain index fund is one decision: buy, hold, reinvest. No manager risk, no
              rebalancing calculus, no tracking multiple strategies. Over 30-year horizons, the
              equity risk premium has consistently rewarded patience. If you can hold through
              drawdowns and your timeline is genuinely long, the index wins on simplicity.
            </p>
          </div>
          <div className={styles.principle}>
            <span className={styles.principleLabel}>Who the trade-off favors</span>
            <p className={styles.principleText}>
              Alpha stacking makes the most sense over medium-term horizons (about 10 to 20 years), or when
              sequence-of-return risk matters: near retirement, in distribution phase, or when a major
              drawdown would change your plan. An index fund makes the most sense when your horizon is long
              and you can ignore the ride.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="s6">
        <h2 id="s6" className={styles.sectionTitle}>
          Where to start
        </h2>
        <p className={styles.body}>
          Start with the model portfolios. Pick one that matches your situation, read the{' '}
          <Link href={etfHref} className={styles.inlineLink}>
            ETF pages
          </Link>{' '}
          for each holding, and rebuild it in the portfolio builder to see the historical numbers. Typing
          the weights turns the story into a chart you can inspect.
        </p>
        <p className={styles.body}>
          The Capital and Alpha Efficiency grades on each ETF page are a useful filter: they show whether a
          fund is delivering on its role after costs.
        </p>
      </section>

      <div className={styles.ctaRow}>
        <Link href={portfoliosHref} className={styles.cta}>
          Browse model portfolios →
        </Link>
        <Link href={builderHref} className={styles.cta}>
          Open portfolio builder →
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
