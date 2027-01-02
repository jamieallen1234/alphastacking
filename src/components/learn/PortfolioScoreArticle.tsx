import Link from 'next/link'
import { portfoliosPath, learnPath } from '@/lib/siteRegion'
import { PORTFOLIO_SCORE_WEIGHTS } from '@/lib/portfolioHubGrade'
import styles from './LearnArticle.module.css'

export default function PortfolioScoreArticle({ edition }: { edition: 'us' | 'ca' }) {
  const isCa = edition === 'ca'
  const portfolioHref = portfoliosPath(isCa)
  const learnHref = learnPath(isCa)

  return (
    <article className={styles.article}>
      <header>
        <div className={styles.headerRow}>
          <span className={styles.eyebrow}>Reference</span>
          <span className={styles.readTime}>~3 min read</span>
        </div>
        <h1 className={styles.title}>How portfolio scores work</h1>
        <p className={styles.deck}>
          What the A/B/C grade on each portfolio means, how it is calculated, and what it does not
          tell you.
        </p>
      </header>

      <section className={styles.section} aria-labelledby="s1">
        <h2 id="s1" className={styles.sectionTitle}>
          What the score is
        </h2>
        <p className={styles.body}>
          Every model portfolio earns a grade from A+ to D. The score compares the portfolio’s
          return and largest peak-to-trough loss with its benchmark. It also rewards lower
          sensitivity to the stock market.
        </p>
        <p className={styles.body}>
          Each factor earns up to five points. The weighted average determines the grade.
          A+ starts at 4.5 points and A starts at 3.5.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="s2">
        <h2 id="s2" className={styles.sectionTitle}>
          Three factors, three weights
        </h2>
        <p className={styles.body}>
          The score gives returns the most weight. Drawdown and beta measure different kinds of risk.
        </p>
        <div className={styles.principles}>
          <div className={styles.principle}>
            <span className={styles.principleLabel}>Excess return ({PORTFOLIO_SCORE_WEIGHTS.returns}%)</span>
            <p className={styles.principleText}>
              The score compares total returns as a ratio. If the benchmark gains 10%, a portfolio
              that gains 15% earns all five points because its return is 50% higher. A gain of
              12.5% earns four points. A gain just above 10% earns three.
            </p>
          </div>
          <div className={styles.principle}>
            <span className={styles.principleLabel}>Max drawdown ({PORTFOLIO_SCORE_WEIGHTS.drawdown}%)</span>
            <p className={styles.principleText}>
              A drawdown at least 40% smaller than the benchmark’s earns five points.
              If the benchmark falls 20% from peak to trough, a portfolio that falls 12%
              earns all five points.
            </p>
          </div>
          <div className={styles.principle}>
            <span className={styles.principleLabel}>Beta ({PORTFOLIO_SCORE_WEIGHTS.beta}%)</span>
            <p className={styles.principleText}>
              Beta measures sensitivity to SPY. A weighted beta of 0.50 or less earns five
              points. A beta of 0.80 earns four and a beta of 1.0 earns three.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="s3">
        <h2 id="s3" className={styles.sectionTitle}>
          How the score blends over time
        </h2>
        <p className={styles.body}>
          The last 12 months and the full available history each count for half of the final
          score. Both windows use the same portfolio beta.
        </p>
        <p className={styles.body}>
          If a portfolio is under one year old, only the full-history window is used. The final
          grade is then dropped by one letter to flag the short track record. A short window is
          unlikely to have covered more than one or two of the five market environments
          (growth, inflation, recession, deflation, and choppy/sideways markets), so a
          high score early on carries less weight. A new portfolio that would otherwise score A
          will show B+ until it has at least one full year of data.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="s4">
        <h2 id="s4" className={styles.sectionTitle}>
          What the grades mean in practice
        </h2>
        <dl className={styles.defChart}>
          {([
            ['A+', 'Substantially beat SPY with a smaller drawdown. Strong returns and better downside protection across the measured window.'],
            ['A',  'Meaningfully beat SPY with a similar or smaller drawdown. The portfolio has earned its complexity over the measured period.'],
            ['B+', 'Beat SPY modestly, or matched it with a clearly better drawdown. SPY itself scores B+ under this formula.'],
            ['B',  'May have matched SPY on returns with a larger drawdown or higher beta.'],
            ['C',  'Lagged SPY or had a noticeably worse drawdown. Worth understanding why before investing.'],
            ['D',  'Both underperformed SPY and had a worse drawdown over the same period.'],
          ] as const).map(([grade, desc]) => (
            <div key={grade} className={styles.defRow} style={{ padding: '0.45rem 1.15rem', gridTemplateColumns: '2.5rem 1fr' }}>
              <dt className={styles.defTerm}>{grade}</dt>
              <dd className={styles.defDesc}>{desc}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.section} aria-labelledby="s5">
        <h2 id="s5" className={styles.sectionTitle}>
          What the score does not tell you
        </h2>
        <p className={styles.body}>
          The score uses historical results against the benchmark shown on each portfolio chart. A portfolio with a B
          might suit your goals better than an A-rated one if the A relies on one specific market
          environment to shine.
        </p>
        <p className={styles.body}>
          The measured window may only cover one or two of those five environments. A high score
          in a limited window is not the same as a strategy that holds up across all of them.
        </p>
        <p className={styles.body}>
          Use the score as a starting point, not a conclusion. Read the portfolio description and
          understand the strategy before making a decision based on the grade alone.
        </p>
      </section>

      <div className={styles.ctaRow}>
        <Link href={portfolioHref} className={styles.cta}>
          Browse model portfolios →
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
