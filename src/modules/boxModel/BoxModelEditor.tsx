import React from 'react';
import { Box, Square } from 'lucide-react';
import { useLayoutStore } from '@/store/useLayoutStore';
import { useEditorStore } from '@/store/useEditorStore';
import { Select } from '@/components/Select';
import { NumberInput } from '@/components/NumberInput';
import type { LayoutElement, BoxEdges } from '@/types/layout';

export const BoxModelEditor: React.FC = () => {
  const { selectedElementId } = useEditorStore();
  const { getElement, updateElementStyles } = useLayoutStore();

  const element = selectedElementId ? getElement(selectedElementId) : null;

  if (!element) {
    return (
      <div className="p-4 text-center text-slate-500 text-sm">
        选择一个元素以编辑盒模型属性
      </div>
    );
  }

  const styles = element.styles;

  const updateMargin = (edge: keyof BoxEdges, value: number) => {
    updateElementStyles(element.id, {
      margin: { ...styles.margin, [edge]: value },
    });
  };

  const updatePadding = (edge: keyof BoxEdges, value: number) => {
    updateElementStyles(element.id, {
      padding: { ...styles.padding, [edge]: value },
    });
  };

  const updateBorderWidth = (edge: 'top' | 'right' | 'bottom' | 'left', value: number) => {
    updateElementStyles(element.id, {
      border: {
        ...styles.border,
        [edge]: { ...styles.border[edge], width: value },
      },
    });
  };

  const updateBorderStyle = (style: string) => {
    const newBorder = { ...styles.border };
    (['top', 'right', 'bottom', 'left'] as const).forEach((edge) => {
      newBorder[edge] = { ...newBorder[edge], style: style as any };
    });
    updateElementStyles(element.id, { border: newBorder });
  };

  const updateBorderColor = (color: string) => {
    const newBorder = { ...styles.border };
    (['top', 'right', 'bottom', 'left'] as const).forEach((edge) => {
      newBorder[edge] = { ...newBorder[edge], color };
    });
    updateElementStyles(element.id, { border: newBorder });
  };

  const updateBorderUnit = (unit: string) => {
    updateElementStyles(element.id, {
      margin: { ...styles.margin, unit: unit as any },
      padding: { ...styles.padding, unit: unit as any },
    });
  };

  return (
    <div className="p-4 space-y-5 max-h-[calc(100vh-200px)] overflow-y-auto">
      <div className="flex items-center gap-2 mb-4">
        <Box className="w-4 h-4 text-pink-400" />
        <span className="text-sm font-medium text-slate-200">盒模型编辑器</span>
      </div>

      <div className="space-y-3">
        <span className="text-xs text-slate-400">Box Sizing</span>
        <Select
          value={styles.boxSizing}
          onChange={(val) =>
            updateElementStyles(element.id, { boxSizing: val as any })
          }
          options={[
            { value: 'content-box', label: 'Content Box' },
            { value: 'border-box', label: 'Border Box' },
          ]}
        />
      </div>

      <div className="space-y-3">
        <span className="text-xs text-slate-400">尺寸单位</span>
        <Select
          value={styles.margin.unit}
          onChange={updateBorderUnit}
          options={[
            { value: 'px', label: '像素 (px)' },
            { value: '%', label: '百分比 (%)' },
            { value: 'rem', label: 'rem' },
            { value: 'em', label: 'em' },
          ]}
        />
      </div>

      <div className="relative mx-auto" style={{ width: '240px', height: '240px' }}>
        <div className="absolute inset-0 border-2 border-dashed border-orange-500/50 rounded-lg flex flex-col items-center justify-center">
          <span className="absolute top-1 text-[10px] text-orange-400 font-mono">Margin</span>

          <div className="absolute top-2 left-1/2 -translate-x-1/2">
            <input
              type="number"
              value={styles.margin.top}
              onChange={(e) => updateMargin('top', Number(e.target.value))}
              className="w-12 h-6 text-center text-xs bg-slate-800 border border-orange-500/50 rounded text-orange-400 font-mono focus:outline-none focus:border-orange-400"
            />
          </div>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
            <input
              type="number"
              value={styles.margin.bottom}
              onChange={(e) => updateMargin('bottom', Number(e.target.value))}
              className="w-12 h-6 text-center text-xs bg-slate-800 border border-orange-500/50 rounded text-orange-400 font-mono focus:outline-none focus:border-orange-400"
            />
          </div>
          <div className="absolute left-2 top-1/2 -translate-y-1/2">
            <input
              type="number"
              value={styles.margin.left}
              onChange={(e) => updateMargin('left', Number(e.target.value))}
              className="w-12 h-6 text-center text-xs bg-slate-800 border border-orange-500/50 rounded text-orange-400 font-mono focus:outline-none focus:border-orange-400"
            />
          </div>
          <div className="absolute right-2 top-1/2 -translate-y-1/2">
            <input
              type="number"
              value={styles.margin.right}
              onChange={(e) => updateMargin('right', Number(e.target.value))}
              className="w-12 h-6 text-center text-xs bg-slate-800 border border-orange-500/50 rounded text-orange-400 font-mono focus:outline-none focus:border-orange-400"
            />
          </div>

          <div className="absolute inset-6 border-2 border-dashed border-cyan-500/50 rounded flex flex-col items-center justify-center">
            <span className="absolute top-1 text-[10px] text-cyan-400 font-mono">Padding</span>

            <div className="absolute top-2 left-1/2 -translate-x-1/2">
              <input
                type="number"
                value={styles.padding.top}
                onChange={(e) => updatePadding('top', Number(e.target.value))}
                className="w-12 h-6 text-center text-xs bg-slate-800 border border-cyan-500/50 rounded text-cyan-400 font-mono focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
              <input
                type="number"
                value={styles.padding.bottom}
                onChange={(e) => updatePadding('bottom', Number(e.target.value))}
                className="w-12 h-6 text-center text-xs bg-slate-800 border border-cyan-500/50 rounded text-cyan-400 font-mono focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div className="absolute left-2 top-1/2 -translate-y-1/2">
              <input
                type="number"
                value={styles.padding.left}
                onChange={(e) => updatePadding('left', Number(e.target.value))}
                className="w-12 h-6 text-center text-xs bg-slate-800 border border-cyan-500/50 rounded text-cyan-400 font-mono focus:outline-none focus:border-cyan-400"
              />
            </div>
            <div className="absolute right-2 top-1/2 -translate-y-1/2">
              <input
                type="number"
                value={styles.padding.right}
                onChange={(e) => updatePadding('right', Number(e.target.value))}
                className="w-12 h-6 text-center text-xs bg-slate-800 border border-cyan-500/50 rounded text-cyan-400 font-mono focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="absolute inset-6 border-2 border-green-500/50 rounded flex items-center justify-center">
              <span className="absolute top-1 text-[10px] text-green-400 font-mono">Border</span>
              <div className="flex flex-col items-center gap-1">
                <div className="flex gap-1">
                  <input
                    type="number"
                    value={styles.border.top.width}
                    onChange={(e) => updateBorderWidth('top', Number(e.target.value))}
                    className="w-8 h-5 text-center text-[10px] bg-slate-800 border border-green-500/50 rounded text-green-400 font-mono focus:outline-none"
                  />
                </div>
                <div className="flex gap-1 items-center">
                  <input
                    type="number"
                    value={styles.border.left.width}
                    onChange={(e) => updateBorderWidth('left', Number(e.target.value))}
                    className="w-8 h-5 text-center text-[10px] bg-slate-800 border border-green-500/50 rounded text-green-400 font-mono focus:outline-none"
                  />
                  <Square className="w-4 h-4 text-green-400/50" />
                  <input
                    type="number"
                    value={styles.border.right.width}
                    onChange={(e) => updateBorderWidth('right', Number(e.target.value))}
                    className="w-8 h-5 text-center text-[10px] bg-slate-800 border border-green-500/50 rounded text-green-400 font-mono focus:outline-none"
                  />
                </div>
                <div className="flex gap-1">
                  <input
                    type="number"
                    value={styles.border.bottom.width}
                    onChange={(e) => updateBorderWidth('bottom', Number(e.target.value))}
                    className="w-8 h-5 text-center text-[10px] bg-slate-800 border border-green-500/50 rounded text-green-400 font-mono focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <span className="text-xs text-slate-400">边框样式</span>
          <Select
            value={styles.border.top.style}
            onChange={updateBorderStyle}
            options={[
              { value: 'none', label: 'None' },
              { value: 'solid', label: 'Solid' },
              { value: 'dashed', label: 'Dashed' },
              { value: 'dotted', label: 'Dotted' },
              { value: 'double', label: 'Double' },
            ]}
          />
        </div>
        <div className="space-y-2">
          <span className="text-xs text-slate-400">边框颜色</span>
          <input
            type="color"
            value={styles.border.top.color}
            onChange={(e) => updateBorderColor(e.target.value)}
            className="w-full h-8 bg-slate-800 border border-slate-600 rounded cursor-pointer"
          />
        </div>
      </div>

      <div className="space-y-2">
        <span className="text-xs text-slate-400">背景颜色</span>
        <div className="flex gap-2">
          <input
            type="color"
            value={styles.backgroundColor}
            onChange={(e) =>
              updateElementStyles(element.id, { backgroundColor: e.target.value })
            }
            className="w-10 h-8 bg-slate-800 border border-slate-600 rounded cursor-pointer"
          />
          <input
            type="text"
            value={styles.backgroundColor}
            onChange={(e) =>
              updateElementStyles(element.id, { backgroundColor: e.target.value })
            }
            className="flex-1 h-8 px-2 bg-slate-800 border border-slate-600 rounded text-sm
              text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <span className="text-xs text-slate-400">宽度</span>
          <input
            type="text"
            value={styles.width}
            onChange={(e) => updateElementStyles(element.id, { width: e.target.value })}
            className="w-full h-8 px-2 bg-slate-800 border border-slate-600 rounded text-sm
              text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
          />
        </div>
        <div className="space-y-2">
          <span className="text-xs text-slate-400">高度</span>
          <input
            type="text"
            value={styles.height}
            onChange={(e) => updateElementStyles(element.id, { height: e.target.value })}
            className="w-full h-8 px-2 bg-slate-800 border border-slate-600 rounded text-sm
              text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <span className="text-xs text-slate-400">最小宽度</span>
          <input
            type="text"
            value={styles.minWidth}
            onChange={(e) => updateElementStyles(element.id, { minWidth: e.target.value })}
            className="w-full h-8 px-2 bg-slate-800 border border-slate-600 rounded text-sm
              text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
          />
        </div>
        <div className="space-y-2">
          <span className="text-xs text-slate-400">最小高度</span>
          <input
            type="text"
            value={styles.minHeight}
            onChange={(e) => updateElementStyles(element.id, { minHeight: e.target.value })}
            className="w-full h-8 px-2 bg-slate-800 border border-slate-600 rounded text-sm
              text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>
    </div>
  );
};
