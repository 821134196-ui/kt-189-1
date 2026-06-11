import React from 'react';
import { cn } from '@/lib/utils';
import { useLayoutStore } from '@/store/useLayoutStore';
import { useEditorStore } from '@/store/useEditorStore';
import { CanvasElement } from './CanvasElement';

export const Canvas: React.FC = () => {
  const { document } = useLayoutStore();
  const { showGrid, zoom, deselectElement } = useEditorStore();

  const handleCanvasClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      deselectElement();
    }
  };

  return (
    <div
      className="flex-1 bg-slate-900 overflow-auto p-8 relative"
      onClick={handleCanvasClick}
    >
      <div
        className={cn(
          'absolute inset-0 pointer-events-none',
          showGrid && 'bg-grid-pattern'
        )}
        style={{
          backgroundSize: `${20 * zoom}px ${20 * zoom}px`,
          backgroundImage: showGrid
            ? `linear-gradient(to right, rgba(100, 116, 139, 0.1) 1px, transparent 1px),
               linear-gradient(to bottom, rgba(100, 116, 139, 0.1) 1px, transparent 1px)`
            : 'none',
        }}
      />

      <div
        className="relative mx-auto bg-slate-800 rounded-lg shadow-2xl overflow-hidden"
        style={{
          width: document.viewport.width,
          height: document.viewport.height,
          transform: `scale(${zoom})`,
          transformOrigin: 'top center',
          transition: 'transform 0.2s ease',
        }}
      >
        <div className="absolute top-0 left-0 right-0 h-6 bg-slate-700/50 flex items-center px-3 border-b border-slate-600/50 z-10">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
          </div>
          <div className="flex-1 text-center text-[11px] text-slate-400 font-mono">
            {document.viewport.width} × {document.viewport.height}
          </div>
        </div>

        <div className="absolute inset-0 pt-6">
          <CanvasElement element={document.rootContainer} isRoot />
        </div>
      </div>
    </div>
  );
};
