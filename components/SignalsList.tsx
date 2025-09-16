'use client';

import { Signal } from '../lib/types';
import { SignalIndicator } from './SignalIndicator';
import { Clock } from 'lucide-react';

interface SignalsListProps {
  signals: Signal[];
  selectedAsset: string;
}

export function SignalsList({ signals, selectedAsset }: SignalsListProps) {
  const filteredSignals = signals.filter(signal => 
    signal.assetSymbol === selectedAsset
  );

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Just now';
    if (diffHours === 1) return '1 hour ago';
    return `${diffHours} hours ago`;
  };

  return (
    <div className="bg-surface rounded-lg p-4 shadow-card animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-text-primary">
          Trading Signals
        </h3>
        <div className="flex items-center space-x-1 text-text-secondary">
          <Clock className="w-4 h-4" />
          <span className="text-sm">Live</span>
        </div>
      </div>
      
      {filteredSignals.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-text-secondary">No signals for {selectedAsset}</p>
          <p className="text-xs text-text-secondary mt-1">
            Signals will appear when conditions are met
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredSignals.map((signal) => (
            <div
              key={signal.signalId}
              className="flex items-start space-x-3 p-3 bg-background rounded-lg"
            >
              <SignalIndicator type={signal.type} confidence={signal.confidence} />
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium text-text-primary">
                    {signal.type.toUpperCase()} {signal.assetSymbol}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {formatTime(signal.timestamp)}
                  </p>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {signal.description}
                </p>
                <div className="flex items-center space-x-2 mt-2">
                  <div className="flex items-center space-x-1">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span className="text-xs text-text-secondary">
                      {Math.round(signal.confidence * 100)}% confidence
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
