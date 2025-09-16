'use client';

import { Settings, TrendingUp } from 'lucide-react';

interface HeaderProps {
  isCustomizing: boolean;
  onToggleCustomize: () => void;
}

export function Header({ isCustomizing, onToggleCustomize }: HeaderProps) {
  return (
    <div className="flex items-center justify-between animate-fade-in">
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-background" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-text-primary">COT Signals</h1>
          <p className="text-sm text-text-secondary">Navigate Markets with Data</p>
        </div>
      </div>
      
      <button
        onClick={onToggleCustomize}
        className={`p-2 rounded-lg transition-colors duration-200 ${
          isCustomizing 
            ? 'bg-accent text-background' 
            : 'bg-surface text-text-secondary hover:text-text-primary'
        }`}
        aria-label="Customize dashboard"
      >
        <Settings className="w-5 h-5" />
      </button>
    </div>
  );
}
