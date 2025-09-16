'use client';

interface SentimentMeterProps {
  score: number; // 0-1 range
  size?: 'sm' | 'md' | 'lg';
}

export function SentimentMeter({ score, size = 'md' }: SentimentMeterProps) {
  const getSentimentColor = (score: number) => {
    if (score >= 0.7) return 'text-accent';
    if (score >= 0.5) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getSentimentLabel = (score: number) => {
    if (score >= 0.7) return 'Bullish';
    if (score >= 0.5) return 'Neutral';
    return 'Bearish';
  };

  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-12 h-12 text-sm',
    lg: 'w-16 h-16 text-base',
  };

  const percentage = Math.round(score * 100);

  return (
    <div className="flex flex-col items-center space-y-1">
      <div className={`
        ${sizeClasses[size]} 
        rounded-full border-2 border-surface
        flex items-center justify-center font-bold
        ${getSentimentColor(score)}
        relative overflow-hidden
      `}>
        <div 
          className="absolute bottom-0 left-0 right-0 bg-current opacity-20 transition-all duration-300"
          style={{ height: `${percentage}%` }}
        />
        <span className="relative z-10">{percentage}</span>
      </div>
      {size !== 'sm' && (
        <p className={`text-xs ${getSentimentColor(score)}`}>
          {getSentimentLabel(score)}
        </p>
      )}
    </div>
  );
}
