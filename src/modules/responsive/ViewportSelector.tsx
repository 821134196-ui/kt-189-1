import React, { useState } from 'react';
import { Monitor, Tablet, Smartphone, ChevronDown, RotateCcw } from 'lucide-react';
import { useLayoutStore } from '@/store/useLayoutStore';
import { useEditorStore } from '@/store/useEditorStore';
import { cn } from '@/lib/utils';

export interface ViewportPreset {
  id: string;
  name: string;
  width: number;
  height: number;
  icon: React.ReactNode;
}

export const viewportPresets: ViewportPreset[] = [
  { id: 'desktop', name: 'Desktop', width: 1200, height: 800, icon: <Monitor className="w-4 h-4" /> },
  { id: 'laptop', name: 'Laptop', width: 1024, height: 768, icon: <Monitor className="w-4 h-4" /> },
  { id: 'tablet-landscape', name: 'Tablet (横)', width: 1024, height: 768, icon: <Tablet className="w-4 h-4 rotate-0" /> },
  { id: 'tablet-portrait', name: 'Tablet (竖)', width: 768, height: 1024, icon: <Tablet className="w-4 h-4 rotate-90" /> },
  { id: 'mobile-landscape', name: 'Mobile (横)', width: 667, height: 375, icon: <Smartphone className="w-4 h-4 rotate-0" /> },
  { id: 'mobile-portrait', name: 'Mobile (竖)', width: 375, height: 667, icon: <Smartphone className="w-4 h-4 rotate-90" /> },
];

export const ViewportSelector: React.FC = () => {
  const { updateViewport, document } = useLayoutStore();
  const { activeViewportPreset, setActiveViewportPreset, setZoom } = useEditorStore();
  const [isOpen, setIsOpen] = useState(false);

  const currentPreset = viewportPresets.find((p) => p.id === activeViewportPreset) || viewportPresets[0];

  const handleSelectPreset = (preset: ViewportPreset) => {
    setActiveViewportPreset(preset.id);
    updateViewport({
      width: preset.width,
      height: preset.height,
      name: preset.name,
    });
    setIsOpen(false);
  };

  const handleReset = () => {
    setActiveViewportPreset('desktop');
    updateViewport({
      width: 1200,
      height: 800,
      name: 'Desktop',
    });
    setZoom(1);
  };

  return (
    <div className="flex items-center gap-2">
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 
            border border-slate-600 rounded-md text-sm text-slate-200 transition-colors"
        >
          {currentPreset.icon}
          <span>{currentPreset.name}</span>
          <span className="text-slate-500 text-xs font-mono">
            {document.viewport.width}×{document.viewport.height}
          </span>
          <ChevronDown className={cn('w-4 h-4 transition-transform', isOpen && 'rotate-180')} />
        </button>

        {isOpen && (
          <div className="absolute top-full left-0 mt-1 w-64 bg-slate-800 border border-slate-700 
            rounded-md shadow-xl z-50 overflow-hidden">
            <div className="p-2">
              {viewportPresets.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => handleSelectPreset(preset)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-colors',
                    activeViewportPreset === preset.id
                      ? 'bg-cyan-500/20 text-cyan-400'
                      : 'text-slate-300 hover:bg-slate-700/50'
                  )}
                >
                  {preset.icon}
                  <span className="flex-1">{preset.name}</span>
                  <span className="text-xs text-slate-500 font-mono">
                    {preset.width}×{preset.height}
                  </span>
                </button>
              ))}
            </div>
            <div className="p-2 border-t border-slate-700">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs text-slate-500">自定义尺寸</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  value={document.viewport.width}
                  onChange={(e) =>
                    updateViewport({
                      ...document.viewport,
                      width: Number(e.target.value),
                    })
                  }
                  className="w-20 h-7 px-2 bg-slate-900 border border-slate-600 rounded text-xs
                    text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
                />
                <span className="text-slate-500">×</span>
                <input
                  type="number"
                  value={document.viewport.height}
                  onChange={(e) =>
                    updateViewport({
                      ...document.viewport,
                      height: Number(e.target.value),
                    })
                  }
                  className="w-20 h-7 px-2 bg-slate-900 border border-slate-600 rounded text-xs
                    text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <button
        onClick={handleReset}
        className="p-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-600 
          rounded-md text-slate-400 hover:text-slate-200 transition-colors"
        title="重置视口"
      >
        <RotateCcw className="w-4 h-4" />
      </button>
    </div>
  );
};
