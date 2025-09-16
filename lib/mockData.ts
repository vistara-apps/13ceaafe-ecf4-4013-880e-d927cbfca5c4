import { Asset, Signal, COTReport, ChartDataPoint } from './types';

export const mockAssets: Asset[] = [
  {
    assetSymbol: 'BTC',
    assetName: 'Bitcoin',
    sentimentScore: 0.72,
    lastUpdated: new Date().toISOString(),
    price: 43174,
    change24h: 2.3,
    volume: 28500000000,
  },
  {
    assetSymbol: 'ETH',
    assetName: 'Ethereum',
    sentimentScore: 0.68,
    lastUpdated: new Date().toISOString(),
    price: 2650,
    change24h: 1.8,
    volume: 15200000000,
  },
  {
    assetSymbol: 'SOL',
    assetName: 'Solana',
    sentimentScore: 0.85,
    lastUpdated: new Date().toISOString(),
    price: 98.5,
    change24h: 5.2,
    volume: 3400000000,
  },
  {
    assetSymbol: 'AVAX',
    assetName: 'Avalanche',
    sentimentScore: 0.45,
    lastUpdated: new Date().toISOString(),
    price: 35.8,
    change24h: -1.2,
    volume: 890000000,
  },
  {
    assetSymbol: 'MATIC',
    assetName: 'Polygon',
    sentimentScore: 0.58,
    lastUpdated: new Date().toISOString(),
    price: 0.92,
    change24h: 0.8,
    volume: 450000000,
  },
  {
    assetSymbol: 'ADA',
    assetName: 'Cardano',
    sentimentScore: 0.41,
    lastUpdated: new Date().toISOString(),
    price: 0.48,
    change24h: -0.5,
    volume: 320000000,
  },
];

export const mockSignals: Signal[] = [
  {
    signalId: '1',
    assetSymbol: 'BTC',
    type: 'buy',
    timestamp: new Date().toISOString(),
    confidence: 0.85,
    description: 'Strong bullish sentiment + COT data shows institutional accumulation',
  },
  {
    signalId: '2',
    assetSymbol: 'SOL',
    type: 'buy',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    confidence: 0.78,
    description: 'Positive sentiment surge with increasing retail interest',
  },
  {
    signalId: '3',
    assetSymbol: 'AVAX',
    type: 'sell',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    confidence: 0.72,
    description: 'Bearish sentiment trend with profit-taking signals',
  },
];

export const mockCOTData: COTReport[] = [
  {
    reportDate: '2024-01-15',
    assetSymbol: 'BTC',
    reportData: {
      commercialLong: 45000,
      commercialShort: 32000,
      nonCommercialLong: 78000,
      nonCommercialShort: 65000,
      openInterest: 220000,
    },
    simplifiedSummary: 'Institutions are net long, showing confidence in Bitcoin\'s direction.',
  },
];

export const mockChartData: ChartDataPoint[] = [
  { date: 'Jan', value: 42000, sentiment: 0.65 },
  { date: 'Feb', value: 45000, sentiment: 0.72 },
  { date: 'Mar', value: 48000, sentiment: 0.78 },
  { date: 'Apr', value: 46000, sentiment: 0.68 },
  { date: 'May', value: 50000, sentiment: 0.82 },
  { date: 'Jun', value: 47000, sentiment: 0.71 },
  { date: 'Jul', value: 43000, sentiment: 0.58 },
  { date: 'Aug', value: 45000, sentiment: 0.69 },
  { date: 'Sep', value: 44000, sentiment: 0.64 },
  { date: 'Oct', value: 43174, sentiment: 0.72 },
];
