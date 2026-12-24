import type { Metadata } from 'next'
import LearnArticleShell from '@/components/learn/LearnArticleShell'
import ReturnStackingExplainedArticle from '@/components/learn/ReturnStackingExplainedArticle'
import { RETURN_STACKING_EXPLAINED_SLUG } from '@/lib/learnArticles'
import { pairedAlternates } from '@/lib/seoAlternates'

export const metadata: Metadata = {
  title: 'What Is Return Stacking? ETF Examples, Costs, and Risks | Canada',
  description:
    'See what $100 buys in U.S.-listed RSST, RSSB, and NTSX. Compare what each ETF stacks and when it can lose money.',
  alternates: pairedAlternates('/learn/return-stacking-explained', '/ca/learn/return-stacking-explained', 'ca'),
}

export default function CaReturnStackingExplainedPage() {
  return (
    <LearnArticleShell edition="ca" currentSlug={RETURN_STACKING_EXPLAINED_SLUG}>
      <ReturnStackingExplainedArticle edition="ca" />
    </LearnArticleShell>
  )
}
