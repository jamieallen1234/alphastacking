import type { Metadata } from 'next'
import LearnArticleShell from '@/components/learn/LearnArticleShell'
import HowToBuildAlphaStackingArticle from '@/components/learn/HowToBuildAlphaStackingArticle'
import { HOW_TO_BUILD_SLUG } from '@/lib/learnArticles'
import { pairedAlternates } from '@/lib/seoAlternates'

export const metadata: Metadata = {
  title: 'How to build an alpha stacking portfolio in Canada | Alpha Stacking',
  description:
    'Build a C$10,000 portfolio with five Canadian-listed ETFs. See each allocation, how to calculate weighted beta and how currency exposure affects CAD returns.',
  alternates: pairedAlternates('/learn/how-to-build-an-alpha-stacking-portfolio', '/ca/learn/how-to-build-an-alpha-stacking-portfolio', 'ca'),
}

export default function CaHowToBuildAlphaStackingPage() {
  return (
    <LearnArticleShell edition="ca" currentSlug={HOW_TO_BUILD_SLUG}>
      <HowToBuildAlphaStackingArticle edition="ca" />
    </LearnArticleShell>
  )
}
