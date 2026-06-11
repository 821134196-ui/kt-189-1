import React from 'react';
import { Grid3X3, Rows, Columns, Grip } from 'lucide-react';
import { useLayoutStore } from '@/store/useLayoutStore';
import { useEditorStore } from '@/store/useEditorStore';
import { Select } from '@/components/Select';
import { Slider } from '@/components/Slider';
import { NumberInput } from '@/components/NumberInput';
import type { ContainerElement, ItemElement } from '@/types/layout';

export const GridPanel: React.FC = () => {
  const { selectedElementId } = useEditorStore();
  const { getElement, updateGridProps, updateGridItemProps, updateLayoutType } = useLayoutStore();

  const element = selectedElementId ? getElement(selectedElementId) : null;

  if (!element) {
    return (
      <div className="p-4 text-center text-slate-500 text-sm">
        选择一个元素以编辑 Grid 属性
      </div>
    );
  }

  const isContainer = element.type === 'container';

  if (isContainer) {
    const container = element as ContainerElement;
    const gridProps = container.gridProps;

    return (
      <div className="p-4 space-y-5 max-h-[calc(100vh-200px)] overflow-y-auto">
        <div className="flex items-center gap-2 mb-4">
          <Grid3X3 className="w-4 h-4 text-purple-400" />
          <span className="text-sm font-medium text-slate-200">Grid 容器属性</span>
        </div>

        <Select
          label="布局类型"
          value={container.layoutType}
          onChange={(val) => updateLayoutType(element.id, val as any)}
          options={[
            { value: 'flex', label: 'Flex' },
            { value: 'grid', label: 'Grid' },
            { value: 'block', label: 'Block' },
          ]}
        />

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Columns className="w-3.5 h-3.5" />
            <span>列模板 (grid-template-columns)</span>
          </div>
          <input
            type="text"
            value={gridProps.gridTemplateColumns}
            onChange={(e) =>
              updateGridProps(element.id, { gridTemplateColumns: e.target.value })
            }
            className="w-full h-8 px-2 bg-slate-800 border border-slate-600 rounded-md text-sm
              text-slate-200 font-mono focus:outline-none focus:border-cyan-500 transition-colors"
            placeholder="如: repeat(3, 1fr)"
          />
          <div className="flex gap-2 flex-wrap">
            {['1fr', 'repeat(2, 1fr)', 'repeat(3, 1fr)', 'repeat(4, 1fr)', 'auto 1fr', '1fr 2fr'].map(
              (preset) => (
                <button
                  key={preset}
                  onClick={() => updateGridProps(element.id, { gridTemplateColumns: preset })}
                  className="px-2 py-1 text-xs bg-slate-700 hover:bg-slate-600 rounded text-slate-300 transition-colors"
                >
                  {preset}
                </button>
              )
            )}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Rows className="w-3.5 h-3.5" />
            <span>行模板 (grid-template-rows)</span>
          </div>
          <input
            type="text"
            value={gridProps.gridTemplateRows}
            onChange={(e) =>
              updateGridProps(element.id, { gridTemplateRows: e.target.value })
            }
            className="w-full h-8 px-2 bg-slate-800 border border-slate-600 rounded-md text-sm
              text-slate-200 font-mono focus:outline-none focus:border-cyan-500 transition-colors"
            placeholder="如: auto 1fr auto"
          />
          <div className="flex gap-2 flex-wrap">
            {['auto', '1fr', 'repeat(2, 1fr)', 'auto 1fr', '100px 1fr'].map((preset) => (
              <button
                key={preset}
                onClick={() => updateGridProps(element.id, { gridTemplateRows: preset })}
                className="px-2 py-1 text-xs bg-slate-700 hover:bg-slate-600 rounded text-slate-300 transition-colors"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Grip className="w-3.5 h-3.5" />
            <span>列间距 (Column Gap)</span>
          </div>
          <Slider
            value={gridProps.columnGap.value}
            min={0}
            max={100}
            unit="px"
            onChange={(val) =>
              updateGridProps(element.id, {
                columnGap: { ...gridProps.columnGap, value: val },
              })
            }
          />
          <NumberInput
            value={gridProps.columnGap.value}
            onChange={(val) =>
              updateGridProps(element.id, {
                columnGap: { ...gridProps.columnGap, value: Number(val) },
              })
            }
            unit={gridProps.columnGap.unit}
            unitOptions={['px', 'rem', 'em', '%']}
            onUnitChange={(unit) =>
              updateGridProps(element.id, {
                columnGap: { ...gridProps.columnGap, unit: unit as any },
              })
            }
          />
        </div>

        <div className="space-y-3">
          <span className="text-xs text-slate-400">行间距 (Row Gap)</span>
          <Slider
            value={gridProps.rowGap.value}
            min={0}
            max={100}
            unit="px"
            onChange={(val) =>
              updateGridProps(element.id, {
                rowGap: { ...gridProps.rowGap, value: val },
              })
            }
          />
          <NumberInput
            value={gridProps.rowGap.value}
            onChange={(val) =>
              updateGridProps(element.id, {
                rowGap: { ...gridProps.rowGap, value: Number(val) },
              })
            }
            unit={gridProps.rowGap.unit}
            unitOptions={['px', 'rem', 'em', '%']}
            onUnitChange={(unit) =>
              updateGridProps(element.id, {
                rowGap: { ...gridProps.rowGap, unit: unit as any },
              })
            }
          />
        </div>

        <div className="space-y-3">
          <span className="text-xs text-slate-400">单元格水平对齐 (Justify Items)</span>
          <Select
            value={gridProps.justifyItems}
            onChange={(val) => updateGridProps(element.id, { justifyItems: val as any })}
            options={[
              { value: 'start', label: '起点 (Start)' },
              { value: 'center', label: '居中 (Center)' },
              { value: 'end', label: '终点 (End)' },
              { value: 'stretch', label: '拉伸 (Stretch)' },
            ]}
          />
        </div>

        <div className="space-y-3">
          <span className="text-xs text-slate-400">单元格垂直对齐 (Align Items)</span>
          <Select
            value={gridProps.alignItems}
            onChange={(val) => updateGridProps(element.id, { alignItems: val as any })}
            options={[
              { value: 'start', label: '起点 (Start)' },
              { value: 'center', label: '居中 (Center)' },
              { value: 'end', label: '终点 (End)' },
              { value: 'stretch', label: '拉伸 (Stretch)' },
            ]}
          />
        </div>

        <div className="space-y-3">
          <span className="text-xs text-slate-400">内容水平对齐 (Justify Content)</span>
          <Select
            value={gridProps.justifyContent}
            onChange={(val) => updateGridProps(element.id, { justifyContent: val as any })}
            options={[
              { value: 'start', label: '起点' },
              { value: 'center', label: '居中' },
              { value: 'end', label: '终点' },
              { value: 'stretch', label: '拉伸' },
              { value: 'space-between', label: '两端对齐' },
              { value: 'space-around', label: '环绕对齐' },
              { value: 'space-evenly', label: '均匀对齐' },
            ]}
          />
        </div>

        <div className="space-y-3">
          <span className="text-xs text-slate-400">内容垂直对齐 (Align Content)</span>
          <Select
            value={gridProps.alignContent}
            onChange={(val) => updateGridProps(element.id, { alignContent: val as any })}
            options={[
              { value: 'start', label: '起点' },
              { value: 'center', label: '居中' },
              { value: 'end', label: '终点' },
              { value: 'stretch', label: '拉伸' },
              { value: 'space-between', label: '两端对齐' },
              { value: 'space-around', label: '环绕对齐' },
              { value: 'space-evenly', label: '均匀对齐' },
            ]}
          />
        </div>

        <div className="space-y-3">
          <span className="text-xs text-slate-400">自动流 (Grid Auto Flow)</span>
          <Select
            value={gridProps.gridAutoFlow}
            onChange={(val) => updateGridProps(element.id, { gridAutoFlow: val as any })}
            options={[
              { value: 'row', label: '行 (Row)' },
              { value: 'column', label: '列 (Column)' },
              { value: 'row dense', label: '行密集' },
              { value: 'column dense', label: '列密集' },
            ]}
          />
        </div>
      </div>
    );
  }

  const item = element as ItemElement;
  const gridItemProps = item.gridItemProps;

  return (
    <div className="p-4 space-y-5 max-h-[calc(100vh-200px)] overflow-y-auto">
      <div className="flex items-center gap-2 mb-4">
        <Grid3X3 className="w-4 h-4 text-purple-400" />
        <span className="text-sm font-medium text-slate-200">Grid 子项属性</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-2">
          <span className="text-xs text-slate-400">列起始</span>
          <input
            type="text"
            value={gridItemProps.gridColumnStart}
            onChange={(e) =>
              updateGridItemProps(element.id, { gridColumnStart: e.target.value })
            }
            className="w-full h-7 px-2 bg-slate-800 border border-slate-600 rounded text-xs
              text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
          />
        </div>
        <div className="space-y-2">
          <span className="text-xs text-slate-400">列结束</span>
          <input
            type="text"
            value={gridItemProps.gridColumnEnd}
            onChange={(e) =>
              updateGridItemProps(element.id, { gridColumnEnd: e.target.value })
            }
            className="w-full h-7 px-2 bg-slate-800 border border-slate-600 rounded text-xs
              text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
          />
        </div>
        <div className="space-y-2">
          <span className="text-xs text-slate-400">行起始</span>
          <input
            type="text"
            value={gridItemProps.gridRowStart}
            onChange={(e) =>
              updateGridItemProps(element.id, { gridRowStart: e.target.value })
            }
            className="w-full h-7 px-2 bg-slate-800 border border-slate-600 rounded text-xs
              text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
          />
        </div>
        <div className="space-y-2">
          <span className="text-xs text-slate-400">行结束</span>
          <input
            type="text"
            value={gridItemProps.gridRowEnd}
            onChange={(e) =>
              updateGridItemProps(element.id, { gridRowEnd: e.target.value })
            }
            className="w-full h-7 px-2 bg-slate-800 border border-slate-600 rounded text-xs
              text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      <div className="space-y-2">
        <span className="text-xs text-slate-400">区域名称 (Grid Area)</span>
        <input
          type="text"
          value={gridItemProps.gridArea}
          onChange={(e) =>
            updateGridItemProps(element.id, { gridArea: e.target.value })
          }
          placeholder="如: header, sidebar, main"
          className="w-full h-7 px-2 bg-slate-800 border border-slate-600 rounded text-sm
            text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
        />
      </div>

      <div className="space-y-3">
        <span className="text-xs text-slate-400">自身水平对齐 (Justify Self)</span>
        <Select
          value={gridItemProps.justifySelf}
          onChange={(val) => updateGridItemProps(element.id, { justifySelf: val as any })}
          options={[
            { value: 'auto', label: '自动' },
            { value: 'start', label: '起点' },
            { value: 'center', label: '居中' },
            { value: 'end', label: '终点' },
            { value: 'stretch', label: '拉伸' },
          ]}
        />
      </div>

      <div className="space-y-3">
        <span className="text-xs text-slate-400">自身垂直对齐 (Align Self)</span>
        <Select
          value={gridItemProps.alignSelf}
          onChange={(val) => updateGridItemProps(element.id, { alignSelf: val as any })}
          options={[
            { value: 'auto', label: '自动' },
            { value: 'start', label: '起点' },
            { value: 'center', label: '居中' },
            { value: 'end', label: '终点' },
            { value: 'stretch', label: '拉伸' },
          ]}
        />
      </div>

      <div className="space-y-3">
        <Slider
          label="排序 (Order)"
          value={gridItemProps.order}
          min={-10}
          max={10}
          step={1}
          onChange={(val) => updateGridItemProps(element.id, { order: val })}
        />
        <NumberInput
          value={gridItemProps.order}
          min={-10}
          max={10}
          onChange={(val) => updateGridItemProps(element.id, { order: Number(val) })}
        />
      </div>
    </div>
  );
};
