'use client';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface SignalIndicatorProps {
  type: 'buy' | 'sell' | 'neutral';
  confidence: number;
}

export function SignalIndicator({ type, confidence }: SignalIndicatorProps) {
  const getIndicatorStyles = () => {
    switch (type) {
      case 'buy':
        return {
          bg: 'bg-accent/20',
          border: 'border-accent/40',
          text: 'text-accent',
          icon: TrendingUp,
        };
      case 'sell':
        return {
          bg: 'bg-red-400/20',
          border: 'border-red-400/40',
          text: 'text-red-400',
          icon: TrendingDown,
        };
      case 'neutral':
        return {
          bg: 'bg-yellow-400/20',
          border: 'border-yellow-400/40',
          text: 'text-yellow-400',
          icon: Minus,
        };
    }
  };

  const styles = getIndicatorStyles();
  const Icon = styles.icon;

  return (
    <div className={`
      w-10 h-10 rounded-lg border flex items-center justify-center
      ${styles.bg} ${styles.border}
    `}>
      <Icon className={`w-5 h-5 ${styles.text}`} />
    </div>
  );
}
