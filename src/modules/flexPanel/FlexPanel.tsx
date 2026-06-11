import React from 'react';
import { Box, AlignLeft, AlignCenter, AlignRight, AlignJustify, ArrowUpDown, ArrowLeftRight } from 'lucide-react';
import { useLayoutStore } from '@/store/useLayoutStore';
import { useEditorStore } from '@/store/useEditorStore';
import { Select } from '@/components/Select';
import { Slider } from '@/components/Slider';
import { NumberInput } from '@/components/NumberInput';
import type { ContainerElement, ItemElement } from '@/types/layout';

export const FlexPanel: React.FC = () => {
  const { selectedElementId } = useEditorStore();
  const { getElement, updateFlexProps, updateFlexItemProps, updateLayoutType } = useLayoutStore();

  const element = selectedElementId ? getElement(selectedElementId) : null;

  if (!element) {
    return (
      <div className="p-4 text-center text-slate-500 text-sm">
        选择一个元素以编辑 Flex 属性
      </div>
    );
  }

  const isContainer = element.type === 'container';

  if (isContainer) {
    const container = element as ContainerElement;
    const flexProps = container.flexProps;

    return (
      <div className="p-4 space-y-5">
        <div className="flex items-center gap-2 mb-4">
          <Box className="w-4 h-4 text-cyan-400" />
          <span className="text-sm font-medium text-slate-200">Flex 容器属性</span>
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
            <ArrowLeftRight className="w-3.5 h-3.5" />
            <span>排列方向</span>
          </div>
          <Select
            value={flexProps.flexDirection}
            onChange={(val) => updateFlexProps(element.id, { flexDirection: val as any })}
            options={[
              { value: 'row', label: '行 (Row)' },
              { value: 'row-reverse', label: '行反向' },
              { value: 'column', label: '列 (Column)' },
              { value: 'column-reverse', label: '列反向' },
            ]}
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ArrowUpDown className="w-3.5 h-3.5" />
            <span>换行方式</span>
          </div>
          <Select
            value={flexProps.flexWrap}
            onChange={(val) => updateFlexProps(element.id, { flexWrap: val as any })}
            options={[
              { value: 'nowrap', label: '不换行 (No Wrap)' },
              { value: 'wrap', label: '换行 (Wrap)' },
              { value: 'wrap-reverse', label: '反向换行' },
            ]}
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <AlignJustify className="w-3.5 h-3.5" />
            <span>主轴对齐 (Justify Content)</span>
          </div>
          <Select
            value={flexProps.justifyContent}
            onChange={(val) => updateFlexProps(element.id, { justifyContent: val as any })}
            options={[
              { value: 'flex-start', label: '起点 (Flex Start)' },
              { value: 'center', label: '居中 (Center)' },
              { value: 'flex-end', label: '终点 (Flex End)' },
              { value: 'space-between', label: '两端对齐' },
              { value: 'space-around', label: '环绕对齐' },
              { value: 'space-evenly', label: '均匀对齐' },
            ]}
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <AlignCenter className="w-3.5 h-3.5" />
            <span>交叉轴对齐 (Align Items)</span>
          </div>
          <Select
            value={flexProps.alignItems}
            onChange={(val) => updateFlexProps(element.id, { alignItems: val as any })}
            options={[
              { value: 'flex-start', label: '起点 (Flex Start)' },
              { value: 'center', label: '居中 (Center)' },
              { value: 'flex-end', label: '终点 (Flex End)' },
              { value: 'stretch', label: '拉伸 (Stretch)' },
              { value: 'baseline', label: '基线 (Baseline)' },
            ]}
          />
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <AlignLeft className="w-3.5 h-3.5" />
            <span>多行对齐 (Align Content)</span>
          </div>
          <Select
            value={flexProps.alignContent}
            onChange={(val) => updateFlexProps(element.id, { alignContent: val as any })}
            options={[
              { value: 'flex-start', label: '起点 (Flex Start)' },
              { value: 'center', label: '居中 (Center)' },
              { value: 'flex-end', label: '终点 (Flex End)' },
              { value: 'stretch', label: '拉伸 (Stretch)' },
              { value: 'space-between', label: '两端对齐' },
              { value: 'space-around', label: '环绕对齐' },
            ]}
          />
        </div>

        <div className="space-y-3">
          <Slider
            label="间距 (Gap)"
            value={flexProps.gap.value}
            min={0}
            max={100}
            unit="px"
            onChange={(val) =>
              updateFlexProps(element.id, {
                gap: { ...flexProps.gap, value: val },
              })
            }
          />
          <NumberInput
            value={flexProps.gap.value}
            onChange={(val) =>
              updateFlexProps(element.id, {
                gap: { ...flexProps.gap, value: Number(val) },
              })
            }
            unit={flexProps.gap.unit}
            unitOptions={['px', 'rem', 'em', '%']}
            onUnitChange={(unit) =>
              updateFlexProps(element.id, {
                gap: { ...flexProps.gap, unit: unit as any },
              })
            }
          />
        </div>
      </div>
    );
  }

  const item = element as ItemElement;
  const flexItemProps = item.flexItemProps;

  return (
    <div className="p-4 space-y-5">
      <div className="flex items-center gap-2 mb-4">
        <Box className="w-4 h-4 text-orange-400" />
        <span className="text-sm font-medium text-slate-200">Flex 子项属性</span>
      </div>

      <div className="space-y-3">
        <Slider
          label="放大比例 (Flex Grow)"
          value={flexItemProps.flexGrow}
          min={0}
          max={10}
          step={1}
          onChange={(val) => updateFlexItemProps(element.id, { flexGrow: val })}
        />
        <NumberInput
          value={flexItemProps.flexGrow}
          min={0}
          max={10}
          onChange={(val) => updateFlexItemProps(element.id, { flexGrow: Number(val) })}
        />
      </div>

      <div className="space-y-3">
        <Slider
          label="缩小比例 (Flex Shrink)"
          value={flexItemProps.flexShrink}
          min={0}
          max={10}
          step={1}
          onChange={(val) => updateFlexItemProps(element.id, { flexShrink: val })}
        />
        <NumberInput
          value={flexItemProps.flexShrink}
          min={0}
          max={10}
          onChange={(val) => updateFlexItemProps(element.id, { flexShrink: Number(val) })}
        />
      </div>

      <div className="space-y-3">
        <span className="text-xs text-slate-400">基础宽度 (Flex Basis)</span>
        <div className="flex gap-2">
          <NumberInput
            className="flex-1"
            value={flexItemProps.flexBasis === 'auto' ? 'auto' : parseInt(flexItemProps.flexBasis) || 0}
            onChange={(val) => {
              const strVal = typeof val === 'string' ? val : `${val}px`;
              updateFlexItemProps(element.id, { flexBasis: strVal });
            }}
          />
          <Select
            className="w-24"
            value={flexItemProps.flexBasis === 'auto' ? 'auto' : 'px'}
            onChange={(val) => {
              if (val === 'auto') {
                updateFlexItemProps(element.id, { flexBasis: 'auto' });
              } else {
                const num = parseInt(flexItemProps.flexBasis) || 0;
                updateFlexItemProps(element.id, { flexBasis: `${num}${val}` });
              }
            }}
            options={[
              { value: 'auto', label: 'auto' },
              { value: 'px', label: 'px' },
              { value: '%', label: '%' },
              { value: 'rem', label: 'rem' },
            ]}
          />
        </div>
      </div>

      <div className="space-y-3">
        <span className="text-xs text-slate-400">自身对齐 (Align Self)</span>
        <Select
          value={flexItemProps.alignSelf}
          onChange={(val) => updateFlexItemProps(element.id, { alignSelf: val as any })}
          options={[
            { value: 'auto', label: '自动 (Auto)' },
            { value: 'flex-start', label: '起点' },
            { value: 'center', label: '居中' },
            { value: 'flex-end', label: '终点' },
            { value: 'stretch', label: '拉伸' },
            { value: 'baseline', label: '基线' },
          ]}
        />
      </div>

      <div className="space-y-3">
        <Slider
          label="排序 (Order)"
          value={flexItemProps.order}
          min={-10}
          max={10}
          step={1}
          onChange={(val) => updateFlexItemProps(element.id, { order: val })}
        />
        <NumberInput
          value={flexItemProps.order}
          min={-10}
          max={10}
          onChange={(val) => updateFlexItemProps(element.id, { order: Number(val) })}
        />
      </div>
    </div>
  );
};
