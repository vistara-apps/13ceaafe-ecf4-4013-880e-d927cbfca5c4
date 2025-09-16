'use client';

import { Asset } from '../lib/types';
import { SentimentMeter } from './SentimentMeter';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface AssetCardProps {
  asset: Asset;
  isSelected: boolean;
  onClick: () => void;
  isCustomizing: boolean;
}

export function AssetCard({ asset, isSelected, onClick, isCustomizing }: AssetCardProps) {
  const formatPrice = (price: number) => {
    if (price >= 1000) {
      return `$${(price / 1000).toFixed(1)}K`;
    }
    return `$${price.toFixed(2)}`;
  };

  const formatChange = (change: number) => {
    const sign = change >= 0 ? '+' : '';
    return `${sign}${change.toFixed(1)}%`;
  };

  return (
    <button
      onClick={onClick}
      className={`
        w-full p-4 rounded-lg transition-all duration-200 text-left
        ${isSelected 
          ? 'bg-primary/20 border border-primary/40 shadow-card' 
          : 'bg-surface hover:bg-surface/80 border border-transparent'
        }
        ${isCustomizing ? 'animate-pulse' : ''}
      `}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-text-primary">{asset.assetSymbol}</p>
            <p className="text-xs text-text-secondary">{asset.assetName}</p>
          </div>
          <SentimentMeter score={asset.sentimentScore} size="sm" />
        </div>
        
        <div>
          <p className="text-lg font-bold text-text-primary">
            {formatPrice(asset.price)}
          </p>
          <div className="flex items-center space-x-1">
            {asset.change24h >= 0 ? (
              <TrendingUp className="w-3 h-3 text-accent" />
            ) : (
              <TrendingDown className="w-3 h-3 text-red-400" />
            )}
            <p className={`text-xs font-medium ${
              asset.change24h >= 0 ? 'text-accent' : 'text-red-400'
            }`}>
              {formatChange(asset.change24h)}
            </p>
          </div>
        </div>
      </div>
    </button>
  );
}
