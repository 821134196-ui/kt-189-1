import React from 'react';
import { cn } from '@/lib/utils';

interface NumberInputProps {
  value: number | string;
  onChange: (value: number | string) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  className?: string;
  unit?: string;
  unitOptions?: string[];
  onUnitChange?: (unit: string) => void;
}

export const NumberInput: React.FC<NumberInputProps> = ({
  value,
  onChange,
  min,
  max,
  step = 1,
  label,
  className,
  unit,
  unitOptions,
  onUnitChange,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === '' || val === '-') {
      onChange(val);
    } else {
      const num = Number(val);
      if (!isNaN(num)) {
        if (min !== undefined && num < min) return;
        if (max !== undefined && num > max) return;
        onChange(num);
      }
    }
  };

  const increment = () => {
    const num = typeof value === 'number' ? value : Number(value) || 0;
    onChange(Math.min(max ?? Infinity, num + step));
  };

  const decrement = () => {
    const num = typeof value === 'number' ? value : Number(value) || 0;
    onChange(Math.max(min ?? -Infinity, num - step));
  };

  return (
    <div className={cn('flex flex-col gap-1', className)}>
      {label && <span className="text-xs text-slate-400">{label}</span>}
      <div className="flex items-center">
        <button
          onClick={decrement}
          className="w-7 h-7 flex items-center justify-center bg-slate-700 hover:bg-slate-600 
            rounded-l-md text-slate-300 transition-colors border border-slate-600 border-r-0"
        >
          -
        </button>
        <input
          type="text"
          value={value}
          onChange={handleChange}
          className="w-full h-7 px-2 bg-slate-800 border border-slate-600 text-center text-sm
            text-slate-200 focus:outline-none focus:border-cyan-500 transition-colors
            [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none 
            [&::-webkit-inner-spin-button]:appearance-none"
        />
        <button
          onClick={increment}
          className="w-7 h-7 flex items-center justify-center bg-slate-700 hover:bg-slate-600 
            rounded-r-md text-slate-300 transition-colors border border-slate-600 border-l-0"
        >
          +
        </button>
        {unitOptions && onUnitChange && (
          <select
            value={unit}
            onChange={(e) => onUnitChange(e.target.value)}
            className="ml-1 h-7 px-2 bg-slate-700 border border-slate-600 rounded-md text-xs
              text-slate-300 focus:outline-none focus:border-cyan-500 cursor-pointer"
          >
            {unitOptions.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
};
