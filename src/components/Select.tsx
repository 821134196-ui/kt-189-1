import React from 'react';
import { cn } from '@/lib/utils';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  label?: string;
  className?: string;
}

export const Select: React.FC<SelectProps> = ({ value, onChange, options, label, className }) => {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      {label && <span className="text-xs text-slate-400">{label}</span>}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-8 px-2 bg-slate-800 border border-slate-600 rounded-md text-sm
          text-slate-200 focus:outline-none focus:border-cyan-500 cursor-pointer transition-colors"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};
