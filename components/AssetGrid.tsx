'use client';

import { Asset } from '../lib/types';
import { AssetCard } from './AssetCard';

interface AssetGridProps {
  assets: Asset[];
  selectedAsset: Asset;
  onSelectAsset: (asset: Asset) => void;
  isCustomizing: boolean;
}

export function AssetGrid({ assets, selectedAsset, onSelectAsset, isCustomizing }: AssetGridProps) {
  return (
    <div className="space-y-4 animate-slide-up">
      {isCustomizing && (
        <div className="bg-surface rounded-lg p-4 border border-accent/20">
          <p className="text-sm text-accent font-medium">Customization Mode</p>
          <p className="text-xs text-text-secondary mt-1">
            Tap and hold cards to rearrange or remove from your dashboard
          </p>
        </div>
      )}
      
      <div className="grid grid-cols-2 gap-4">
        {assets.map((asset) => (
          <AssetCard
            key={asset.assetSymbol}
            asset={asset}
            isSelected={selectedAsset.assetSymbol === asset.assetSymbol}
            onClick={() => onSelectAsset(asset)}
            isCustomizing={isCustomizing}
          />
        ))}
      </div>
    </div>
  );
}
