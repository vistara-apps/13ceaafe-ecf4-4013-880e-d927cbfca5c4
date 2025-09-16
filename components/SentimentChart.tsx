'use client';

import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { Asset } from '../lib/types';
import { mockChartData } from '../lib/mockData';

interface SentimentChartProps {
  asset: Asset;
}

export function SentimentChart({ asset }: SentimentChartProps) {
  return (
    <div className="bg-surface rounded-lg p-4 shadow-card animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-text-primary">
            {asset.assetName} Analysis
          </h3>
          <p className="text-sm text-text-secondary">
            Price & Sentiment Trend
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-text-secondary">Current Sentiment</p>
          <p className="text-lg font-bold text-accent">
            {Math.round(asset.sentimentScore * 100)}%
          </p>
        </div>
      </div>
      
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={mockChartData}>
            <defs>
              <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(220 90% 50%)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(220 90% 50%)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="date" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(0 0% 75%)', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(0 0% 75%)', fontSize: 12 }}
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="hsl(220 90% 50%)"
              strokeWidth={2}
              fill="url(#priceGradient)"
            />
            <Line
              type="monotone"
              dataKey="sentiment"
              stroke="hsl(160 90% 50%)"
              strokeWidth={2}
              dot={false}
              yAxisId="sentiment"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex items-center justify-center space-x-6 mt-4 text-xs">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-primary rounded-full"></div>
          <span className="text-text-secondary">Price</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-accent rounded-full"></div>
          <span className="text-text-secondary">Sentiment</span>
        </div>
      </div>
    </div>
  );
}
