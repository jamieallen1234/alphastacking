export type Region = 'us' | 'ca' | 'mixed'

export interface Portfolio {
  id: string
  badge: string
  featured?: boolean
  name: string
  description: string
  sparkPoints: string
  sparkColor: string
  metrics: {
    return1y: string
    returnPositive: boolean
    sharpe: string
    maxDD: string
  }
  region: Region[]
}

export const portfolios: Portfolio[] = [
  {
    id: 'alpha-stack',
    badge: '★ Core strategy',
    featured: true,
    name: 'US Efficient Core',
    description: 'S&P 500 exposure paired with trend following and global macro. Managed futures can take long and short positions across stocks, bonds, currencies and commodities.',
    sparkPoints: '0,50 20,45 40,38 55,42 70,30 90,25 110,20 130,28 150,15 170,10 190,8 200,5',
    sparkColor: '#c9a84c',
    metrics: { return1y: '+18.4%', returnPositive: true, sharpe: '1.42', maxDD: '-14.2%' },
    region: ['us', 'mixed'],
  },
  {
    id: 'leveraged-premia',
    badge: 'Aggressive',
    name: 'Leveraged Premia',
    description: 'Leveraged S&P 500 exposure paired with trend-following managed futures.',
    sparkPoints: '0,45 15,50 30,35 50,40 70,20 85,30 100,15 120,25 140,10 160,18 180,6 200,3',
    sparkColor: '#5dca8a',
    metrics: { return1y: '+26.1%', returnPositive: true, sharpe: '1.18', maxDD: '-22.7%' },
    region: ['us', 'mixed'],
  },
  {
    id: 'ca-alpha-stack',
    badge: '★ Core strategy',
    featured: true,
    name: 'Canadian Alpha Stack',
    description: 'Leveraged U.S. stocks and global innovators make up 70% of the portfolio. Managed futures and market-neutral equity make up the rest.',
    sparkPoints: '0,50 20,46 40,40 60,35 80,30 100,22 120,18 140,25 160,14 180,9 200,6',
    sparkColor: '#c9a84c',
    metrics: { return1y: '+15.2%', returnPositive: true, sharpe: '1.31', maxDD: '-12.8%' },
    region: ['ca', 'mixed'],
  },
  {
    id: 'ca-conservative',
    badge: 'Conservative',
    name: 'TSX Efficient Core',
    description: 'Global stocks paired with merger arbitrage and market-neutral equity.',
    sparkPoints: '0,50 20,47 40,43 60,40 80,37 100,33 120,29 140,26 160,22 180,18 200,14',
    sparkColor: '#85b7eb',
    metrics: { return1y: '+10.9%', returnPositive: true, sharpe: '1.58', maxDD: '-7.4%' },
    region: ['ca', 'mixed'],
  },
  {
    id: 'ca-aggressive',
    badge: 'Aggressive',
    name: 'Leveraged TSX',
    description: 'Leveraged global stocks paired with long/short equity in North America and emerging markets.',
    sparkPoints: '0,48 15,52 30,38 50,44 70,24 85,34 100,18 120,28 140,12 160,20 180,7 200,4',
    sparkColor: '#5dca8a',
    metrics: { return1y: '+22.3%', returnPositive: true, sharpe: '1.09', maxDD: '-19.5%' },
    region: ['ca', 'mixed'],
  },
]
