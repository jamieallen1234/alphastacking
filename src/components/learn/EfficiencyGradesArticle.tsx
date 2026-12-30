import Link from 'next/link'
import { usEtfHubPath, learnPath, methodologyPath } from '@/lib/siteRegion'
import styles from './LearnArticle.module.css'

export default function EfficiencyGradesArticle({ edition }: { edition: 'us' | 'ca' }) {
  const isCa = edition === 'ca'
  const etfHref = usEtfHubPath(isCa)
  const learnHref = learnPath(isCa)
  const methodologyHref = methodologyPath(isCa)

  return (
    <article className={styles.article}>
      <header>
        <div className={styles.headerRow}>
          <span className={styles.eyebrow}>Reference</span>
          <span className={styles.readTime}>~5 min read</span>
        </div>
        <h1 className={styles.title}>Equity, Alpha, and Stacked Efficiency grades explained</h1>
        <p className={styles.deck}>
          Each ETF page shows one or two letter grades: Equity Efficiency, Alpha Efficiency, or both.
          This article explains what each grade measures, how it is calculated, and what it does not
          tell you.
        </p>
      </header>

      <section className={styles.section} aria-labelledby="s1">
        <h2 id="s1" className={styles.sectionTitle}>
          Why two grades instead of one
        </h2>
        <p className={styles.body}>
          ETFs on this site play different roles. Some sit in the equity sleeve of a stack. Others
          provide diversifying return that doesn&apos;t depend on whether stocks go up.
          Grading both on the same scale misses the point.
        </p>
        <p className={styles.body}>
          <strong>Equity Efficiency</strong> applies to equity-side ETFs: standard index funds, leveraged
          ETFs, and long/short equity funds with beta of 0.8 or higher. It compares the fund’s annualized
          return with its benchmark over the same dates.
        </p>
        <p className={styles.body}>
          <strong>Alpha Efficiency</strong> applies to alpha-side ETFs: managed futures, merger arbitrage,
          systematic alternatives, global macro. It answers how much this sleeve earns above its own cost
          of capital. Long/short and factor funds with beta below 0.8 also receive this grade.
        </p>
        <p className={styles.body}>
          Some ETFs (stacked ETFs) hold both an equity sleeve and an alpha sleeve inside a single fund.
          MATE and RSST, for example, target 100% equity and 100% managed futures. Each sleeve receives
          a grade. Stacked Efficiency averages the two grades using the target exposures as weights.
        </p>
        <h3>How recent performance changes the grade</h3>
        <p className={styles.body}>
          The starting grade uses annualized returns over the fund’s live history, up to five years.
          Once the fund has a year of history, the site checks its three- and six-month returns
          against its benchmark. Each gap uses the actual return over that period.
        </p>
        <p className={styles.body}>
          A fund with 18 months of history that trails by 12 percentage points over six months
          gets a four-point penalty. Six months represents one-third of its history. The same
          shortfall costs a five-year-old fund just 1.2 points.
        </p>
        <p className={styles.body}>
          The site uses the larger of the two impacts once, so the last quarter counts only
          once. A tie goes to the six-month period. Every two points move the grade one step,
          rounded to the nearest step. A four-point penalty takes a B down to C through B−.
          Strong returns can lift the grade by the same rule.
        </p>
        <p className={styles.body}>
          For stacked ETFs, the adjustment applies to the overall grade. The comparison uses
          the equity sleeve’s benchmark return plus the cash and financing hurdle for the period.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="s2">
        <h2 id="s2" className={styles.sectionTitle}>
          Equity Efficiency: how it works
        </h2>
        <p className={styles.body}>
          The usual benchmark is SPY for U.S. funds and XSP.TO for Canadian funds. The grade uses up to
          five years of live adjusted prices. Those returns already reflect fund expenses and financing costs.
        </p>
        <p className={styles.body}>
          The starting grade uses annualized excess return in percentage points. At least
          6 points earns an <strong>A+</strong>. More than 1 earns an <strong>A</strong>.
          Scores from −2 through 1 earn a <strong>B</strong>. Scores from −6 to just below
          −2 earn a <strong>C</strong>. Lower scores earn a <strong>D</strong>.
        </p>
        <p className={styles.body}>
          For a stack with an equity sleeve and an overlay, the grade uses the equity benchmark scaled
          to the sleeve’s exposure. For example, RSSB’s 100% global equity sleeve uses VT once.
          Its Treasury exposure contributes to the alpha grade.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="s3">
        <h2 id="s3" className={styles.sectionTitle}>
          Alpha Efficiency: how it works
        </h2>
        <p className={styles.body}>
          The baseline for Alpha Efficiency is the average U.S. Treasury bill yield over the grading period.
        </p>
        <p className={styles.body}>
          For stacked ETF alpha sleeves (like the managed futures sleeve inside MATE), the hurdle is
          slightly higher: the risk-free rate plus the borrowing cost of running a futures overlay,
          set at 1.75 percentage points per year. The sleeve needs to clear that full cost before it is
          adding value.
        </p>
        <p className={styles.body}>
          The starting score uses annualized return above the hurdle with a beta adjustment.
          At least 15 points earns an <strong>A+</strong>, 8 earns an <strong>A</strong>,
          and 4 earns a <strong>B</strong>. Scores from −2 to just under 4 earn a
          <strong>C</strong>. Lower scores earn a <strong>D</strong>.
        </p>
        <p className={styles.body}>
          A fund that beats its hurdle earns up to 2 extra points as its beta approaches zero. Negative beta
          earns an additional bonus. The formula uses daily returns over the grading period to estimate beta.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="s4">
        <h2 id="s4" className={styles.sectionTitle}>
          What the grades leave out
        </h2>
        <p className={styles.body}>
          The grades use returns. The charts show maximum drawdown separately. A fund can earn an A+
          after a strong five-year run and still suffer a large loss next year.
          A fund with a C may already be recovering.
        </p>
        <p className={styles.body}>
          They don&apos;t measure whether a strategy has a structural reason to earn (that&apos;s in the
          ETF write-up), whether a fund is appropriate for your portfolio, or how funds interact with each
          other. A D-grade alpha fund might still be a useful tail-risk hedge. Two B-grade funds with
          genuinely different return profiles can combine better than two A-grade funds that move together.
        </p>
        <p className={styles.body}>
          Treat grades as a filter, not a ranking. They flag funds that look interesting but have lagged
          their cost hurdle. They do not replace reading the write-ups.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="s5">
        <h2 id="s5" className={styles.sectionTitle}>
          N/A and provisional grades
        </h2>
        <p className={styles.body}>
          The site needs at least four months of live price history to assign a grade.
        </p>
        <p className={styles.body}>
          From four months to a year, grades are provisional. The site lowers the grade by one step
          and caps it at B+. The site refreshes calculated grades monthly. VIRT is a single stock with an editorial grade.
        </p>
        <p className={styles.body}>
          Read the site&apos;s{' '}
          <Link href={methodologyHref} className={styles.inlineLink}>
            methodology
          </Link>{' '}
          for the chart-data and proxy-history assumptions used across the site.
        </p>
      </section>

      <div className={styles.ctaRow}>
        <Link href={etfHref} className={styles.cta}>
          Browse ETFs →
        </Link>
      </div>

      <Link href={learnHref} className={styles.back}>
        ← All Learn articles
      </Link>

      <p className={styles.legal}>
        Educational content only; not investment advice, not a recommendation to buy or sell any security. Past
        performance does not guarantee future results. Leveraged and alternative funds involve substantial risk.
      </p>
    </article>
  )
}
