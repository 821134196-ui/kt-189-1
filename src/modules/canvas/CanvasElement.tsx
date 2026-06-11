import React from 'react';
import { cn } from '@/lib/utils';
import type { LayoutElement, ContainerElement, ItemElement } from '@/types/layout';
import { useLayoutStore } from '@/store/useLayoutStore';
import { useEditorStore } from '@/store/useEditorStore';
import { generateElementStyleObject } from '@/utils/cssUtils';
import { useDragDrop } from './useDragDrop';

interface CanvasElementProps {
  element: LayoutElement;
  isRoot?: boolean;
  depth?: number;
}

export const CanvasElement: React.FC<CanvasElementProps> = ({
  element,
  isRoot = false,
  depth = 0,
}) => {
  const { selectedElementId, selectElement, showElementLabels, hoveredElementId } = useEditorStore();
  const { handleDragStart, handleDragOver, handleDragLeave, handleDrop } = useDragDrop();

  const isSelected = selectedElementId === element.id;
  const isHovered = hoveredElementId === element.id;
  const isContainer = element.type === 'container';

  const style = generateElementStyleObject(element, isRoot);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectElement(element.id);
  };

  const handleDragStartWrapper = (e: React.DragEvent) => {
    if (isRoot) {
      e.preventDefault();
      return;
    }
    handleDragStart(e, element.id);
  };

  const handleDragOverWrapper = (e: React.DragEvent, index?: number) => {
    if (isContainer) {
      const idx = index !== undefined ? index : (element as ContainerElement).children.length;
      handleDragOver(e, element.id, idx);
    }
  };

  const colorClasses = [
    'border-cyan-500/50',
    'border-orange-500/50',
    'border-pink-500/50',
    'border-purple-500/50',
    'border-green-500/50',
  ];

  const depthColor = colorClasses[depth % colorClasses.length];

  const elementContent = isContainer ? (
    <div
      className={cn(
        'w-full h-full relative transition-all',
        isContainer && 'min-h-[60px]'
      )}
      style={style}
    >
      {(element as ContainerElement).children.length === 0 ? (
        <div className="absolute inset-0 flex items-center justify-center text-slate-500 text-sm border-2 border-dashed border-slate-700 rounded m-2">
          拖拽元素到此处
        </div>
      ) : (
        (element as ContainerElement).children.map((child, index) => (
          <div
            key={child.id}
            className="relative"
            onDragOver={(e) => handleDragOverWrapper(e, index)}
            onDragLeave={handleDragLeave}
          >
            <CanvasElement element={child} depth={depth + 1} />
          </div>
        ))
      )}
    </div>
  ) : (
    <div
      className={cn(
        'w-full h-full min-h-[40px] flex items-center justify-center rounded transition-all',
        isHovered && 'ring-2 ring-cyan-400/50'
      )}
      style={style}
    >
      {(element as ItemElement).content || element.label}
    </div>
  );

  return (
    <div
      onClick={handleClick}
      draggable={!isRoot}
      onDragStart={handleDragStartWrapper}
      onDragOver={handleDragOverWrapper as any}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        'relative rounded transition-all duration-150 cursor-pointer group',
        isSelected && [
          'ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-900',
          'z-10',
        ],
        isHovered && !isSelected && 'ring-1 ring-cyan-400/50',
        depth > 0 && `border ${depthColor}`
      )}
    >
      {showElementLabels && !isRoot && (
        <div className="absolute -top-5 left-1 text-[10px] font-mono text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
          {element.label}
          <span className="text-slate-500 ml-1">{element.type}</span>
        </div>
      )}
      {elementContent}
    </div>
  );
};
