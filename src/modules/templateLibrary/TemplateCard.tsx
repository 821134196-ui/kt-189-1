import React from 'react';
import { Layout, Layers, Grid3X3, Menu } from 'lucide-react';
import type { LayoutTemplate } from '@/types/layout';
import { cn } from '@/lib/utils';

interface TemplateCardProps {
  template: LayoutTemplate;
  onApply: (template: LayoutTemplate) => void;
}

const categoryIcons: Record<string, React.ReactNode> = {
  classic: <Layout className="w-4 h-4" />,
  dashboard: <Layers className="w-4 h-4" />,
  card: <Grid3X3 className="w-4 h-4" />,
  navigation: <Menu className="w-4 h-4" />,
};

const categoryColors: Record<string, string> = {
  classic: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
  dashboard: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
  card: 'text-orange-400 bg-orange-500/10 border-orange-500/30',
  navigation: 'text-green-400 bg-green-500/10 border-green-500/30',
};

export const TemplateCard: React.FC<TemplateCardProps> = ({ template, onApply }) => {
  return (
    <div
      className="group p-4 bg-slate-800/50 border border-slate-700/50 rounded-lg cursor-pointer
        transition-all hover:bg-slate-800 hover:border-slate-600 hover:shadow-lg"
      onClick={() => onApply(template)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              'p-1.5 rounded border',
              categoryColors[template.category] || categoryColors.classic
            )}
          >
            {categoryIcons[template.category] || categoryIcons.classic}
          </div>
          <span className="text-sm font-medium text-slate-200">{template.name}</span>
        </div>
      </div>

      <p className="text-xs text-slate-400 mb-3 line-clamp-2">
        {template.description}
      </p>

      <div className="flex items-center justify-between">
        <span className="text-[10px] text-slate-500 uppercase tracking-wider">
          {template.category}
        </span>
        <span
          className="text-xs text-cyan-400 opacity-0 group-hover:opacity-100 
            transition-opacity flex items-center gap-1"
        >
          应用模板 →
        </span>
      </div>
    </div>
  );
};
