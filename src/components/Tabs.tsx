import React from 'react';
import { cn } from '@/lib/utils';

interface TabsProps {
  value: string;
  onChange: (value: string) => void;
  tabs: { id: string; label: string; icon?: React.ReactNode }[];
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({ value, onChange, tabs, className }) => {
  return (
    <div className={cn('flex bg-slate-800/50 rounded-md p-1 gap-1', className)}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={cn(
            'flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium transition-all',
            value === tab.id
              ? 'bg-cyan-500/20 text-cyan-400 shadow-sm'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
          )}
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
    </div>
  );
};
