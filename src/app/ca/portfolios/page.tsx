import PortfoliosHub from '@/components/PortfoliosHub'
import { loadPortfolioHubAlphaBySlug } from '@/lib/loadPortfolioHubAlpha'
import { pairedAlternates } from '@/lib/seoAlternates'

export const metadata = {
  title: 'Portfolios — Alpha Stacking (Canadian edition)',
  description:
    'Canadian and US model portfolios with live total-return charts in each model’s currency, holdings, weights, and one-year excess returns.',
  alternates: pairedAlternates('/portfolios', '/ca/portfolios', 'ca'),
}

export default async function CaPortfoliosHubPage() {
  const hubDataBySlug = await loadPortfolioHubAlphaBySlug()
  return <PortfoliosHub edition="ca" hubDataBySlug={hubDataBySlug} />
}
