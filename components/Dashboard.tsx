'use client';

import { useState } from 'react';
import { AssetGrid } from './AssetGrid';
import { SentimentChart } from './SentimentChart';
import { SignalsList } from './SignalsList';
import { Header } from './Header';
import { mockAssets, mockSignals } from '../lib/mockData';

export function Dashboard() {
  const [selectedAsset, setSelectedAsset] = useState(mockAssets[0]);
  const [isCustomizing, setIsCustomizing] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        <Header 
          isCustomizing={isCustomizing}
          onToggleCustomize={() => setIsCustomizing(!isCustomizing)}
        />
        
        <AssetGrid 
          assets={mockAssets}
          selectedAsset={selectedAsset}
          onSelectAsset={setSelectedAsset}
          isCustomizing={isCustomizing}
        />
        
        <SentimentChart 
          asset={selectedAsset}
        />
        
        <SignalsList 
          signals={mockSignals}
          selectedAsset={selectedAsset.assetSymbol}
        />
      </div>
    </div>
  );
}
