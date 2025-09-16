export interface User {
  userId: string;
  walletAddress: string;
  subscriptionTier: 'free' | 'pro' | 'premium';
  preferences: {
    favoriteAssets: string[];
    dashboardLayout: string[];
    notifications: boolean;
  };
}

export interface Asset {
  assetSymbol: string;
  assetName: string;
  sentimentScore: number;
  lastUpdated: string;
  price: number;
  change24h: number;
  volume: number;
}

export interface Signal {
  signalId: string;
  assetSymbol: string;
  type: 'buy' | 'sell' | 'neutral';
  timestamp: string;
  confidence: number;
  description: string;
}

export interface COTReport {
  reportDate: string;
  assetSymbol: string;
  reportData: {
    commercialLong: number;
    commercialShort: number;
    nonCommercialLong: number;
    nonCommercialShort: number;
    openInterest: number;
  };
  simplifiedSummary: string;
}

export interface ChartDataPoint {
  date: string;
  value: number;
  sentiment?: number;
}
