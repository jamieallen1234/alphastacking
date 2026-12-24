import type { Metadata } from 'next'
import LearnArticleShell from '@/components/learn/LearnArticleShell'
import ReturnStackingExplainedArticle from '@/components/learn/ReturnStackingExplainedArticle'
import { RETURN_STACKING_EXPLAINED_SLUG } from '@/lib/learnArticles'
import { pairedAlternates } from '@/lib/seoAlternates'

export const metadata: Metadata = {
  title: 'What Is Return Stacking? ETF Examples, Costs, and Risks',
  description:
    'See what $100 buys in RSST, RSSB, and NTSX. Compare their stock, bond, and managed futures exposures and see when each return stack can lose money.',
  alternates: pairedAlternates('/learn/return-stacking-explained', '/ca/learn/return-stacking-explained', 'us'),
}

export default function ReturnStackingExplainedPage() {
  return (
    <LearnArticleShell edition="us" currentSlug={RETURN_STACKING_EXPLAINED_SLUG}>
      <ReturnStackingExplainedArticle edition="us" />
    </LearnArticleShell>
  )
}
