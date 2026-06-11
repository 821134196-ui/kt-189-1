import React from 'react';
import {
  Box,
  Grid3X3,
  Square,
  Code,
  Plus,
  Trash2,
  Copy,
  Undo2,
  Redo2,
  Grid,
  Eye,
  ZoomIn,
  ZoomOut,
  LayoutTemplate as LayoutTemplateIcon,
  Sun,
  Moon,
} from 'lucide-react';
import { Canvas } from '@/modules/canvas/Canvas';
import { FlexPanel } from '@/modules/flexPanel/FlexPanel';
import { GridPanel } from '@/modules/gridPanel/GridPanel';
import { BoxModelEditor } from '@/modules/boxModel/BoxModelEditor';
import { CodeGenerator } from '@/modules/codeGenerator/CodeGenerator';
import { TemplateCard, templates } from '@/modules/templateLibrary';
import { ViewportSelector } from '@/modules/responsive/ViewportSelector';
import { Tabs } from '@/components/Tabs';
import { useLayoutStore } from '@/store/useLayoutStore';
import { useEditorStore } from '@/store/useEditorStore';
import type { LayoutTemplate } from '@/types/layout';
import { cn } from '@/lib/utils';

const EditorPage: React.FC = () => {
  const {
    selectedElementId,
    activePanel,
    setActivePanel,
    showTemplates,
    setShowTemplates,
    showGrid,
    toggleGrid,
    showElementLabels,
    toggleElementLabels,
    zoom,
    setZoom,
    theme,
    toggleTheme,
  } = useEditorStore();

  const {
    getElement,
    addItem,
    addContainer,
    removeElement,
    duplicateElement,
    undo,
    redo,
    canUndo,
    canRedo,
    applyTemplate,
  } = useLayoutStore();

  const selectedElement = selectedElementId ? getElement(selectedElementId) : null;

  const handleAddItem = () => {
    const targetId = selectedElement?.type === 'container'
      ? selectedElement.id
      : useLayoutStore.getState().document.rootContainer.id;
    addItem(targetId);
  };

  const handleAddContainer = () => {
    const targetId = selectedElement?.type === 'container'
      ? selectedElement.id
      : useLayoutStore.getState().document.rootContainer.id;
    addContainer(targetId, 'flex');
  };

  const handleRemoveElement = () => {
    if (selectedElementId) {
      removeElement(selectedElementId);
    }
  };

  const handleDuplicateElement = () => {
    if (selectedElementId) {
      duplicateElement(selectedElementId);
    }
  };

  const handleApplyTemplate = (template: LayoutTemplate) => {
    applyTemplate(template.layout);
    setShowTemplates(false);
  };

  const getPanelIcon = (panel: string) => {
    switch (panel) {
      case 'flex':
        return <Box className="w-3.5 h-3.5" />;
      case 'grid':
        return <Grid3X3 className="w-3.5 h-3.5" />;
      case 'box':
        return <Square className="w-3.5 h-3.5" />;
      case 'code':
        return <Code className="w-3.5 h-3.5" />;
      default:
        return null;
    }
  };

  const renderActivePanel = () => {
    if (activePanel === 'code') {
      return <CodeGenerator />;
    }

    const isContainer = selectedElement?.type === 'container';

    if (activePanel === 'flex') {
      if (isContainer || selectedElement?.type === 'item') {
        return <FlexPanel />;
      }
    } else if (activePanel === 'grid') {
      if (isContainer || selectedElement?.type === 'item') {
        return <GridPanel />;
      }
    } else if (activePanel === 'box') {
      if (selectedElement) {
        return <BoxModelEditor />;
      }
    }

    return (
      <div className="p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-800 flex items-center justify-center">
          <Square className="w-8 h-8 text-slate-500" />
        </div>
        <p className="text-slate-500 text-sm">选择画布中的元素以编辑属性</p>
      </div>
    );
  };

  return (
    <div className={cn(
      'h-screen flex flex-col bg-slate-900 text-slate-100',
      theme === 'light' && 'bg-slate-50 text-slate-900'
    )}>
      {/* 顶部工具栏 */}
      <header className="h-14 flex items-center justify-between px-4 border-b border-slate-700/50 bg-slate-900/50 backdrop-blur-sm z-20">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center">
              <Grid3X3 className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-lg bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              CSS Layout Editor
            </span>
          </div>

          <div className="h-6 w-px bg-slate-700/50" />

          <div className="flex items-center gap-1">
            <button
              onClick={undo}
              disabled={!canUndo()}
              className={cn(
                'p-2 rounded-md transition-colors',
                canUndo()
                  ? 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
                  : 'text-slate-700 cursor-not-allowed'
              )}
              title="撤销"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              onClick={redo}
              disabled={!canRedo()}
              className={cn(
                'p-2 rounded-md transition-colors',
                canRedo()
                  ? 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
                  : 'text-slate-700 cursor-not-allowed'
              )}
              title="重做"
            >
              <Redo2 className="w-4 h-4" />
            </button>
          </div>

          <div className="h-6 w-px bg-slate-700/50" />

          <button
            onClick={handleAddItem}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 
              border border-cyan-500/30 rounded-md text-xs text-cyan-400 
              transition-all hover:border-cyan-500/50"
          >
            <Plus className="w-3.5 h-3.5" />
            添加元素
          </button>
          <button
            onClick={handleAddContainer}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-500/10 hover:bg-purple-500/20 
              border border-purple-500/30 rounded-md text-xs text-purple-400 
              transition-all hover:border-purple-500/50"
          >
            <Box className="w-3.5 h-3.5" />
            添加容器
          </button>

          {selectedElement && (
            <>
              <div className="h-6 w-px bg-slate-700/50" />
              <button
                onClick={handleDuplicateElement}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 
                  border border-slate-600 rounded-md text-xs text-slate-300 transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                复制
              </button>
              <button
                onClick={handleRemoveElement}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 hover:bg-red-500/20 
                  border border-red-500/30 rounded-md text-xs text-red-400 
                  transition-all hover:border-red-500/50"
              >
                <Trash2 className="w-3.5 h-3.5" />
                删除
              </button>
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          <ViewportSelector />

          <div className="h-6 w-px bg-slate-700/50" />

          <div className="flex items-center gap-1">
            <button
              onClick={() => setZoom(Math.max(0.25, zoom - 0.25))}
              className="p-2 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
              title="缩小"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs text-slate-400 font-mono w-12 text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              onClick={() => setZoom(Math.min(2, zoom + 0.25))}
              className="p-2 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
              title="放大"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          <div className="h-6 w-px bg-slate-700/50" />

          <button
            onClick={toggleGrid}
            className={cn(
              'p-2 rounded-md transition-colors',
              showGrid
                ? 'bg-cyan-500/20 text-cyan-400'
                : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
            )}
            title="显示网格"
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={toggleElementLabels}
            className={cn(
              'p-2 rounded-md transition-colors',
              showElementLabels
                ? 'bg-cyan-500/20 text-cyan-400'
                : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
            )}
            title="显示元素标签"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowTemplates(!showTemplates)}
            className={cn(
              'p-2 rounded-md transition-colors',
              showTemplates
                ? 'bg-cyan-500/20 text-cyan-400'
                : 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
            )}
            title="模板库"
          >
            <LayoutTemplateIcon className="w-4 h-4" />
          </button>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-md hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
            title="切换主题"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* 左侧模板面板 */}
        {showTemplates && (
          <aside className="w-72 border-r border-slate-700/50 bg-slate-900/50 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-700/50">
              <h2 className="text-sm font-medium text-slate-200 flex items-center gap-2">
                <LayoutTemplateIcon className="w-4 h-4 text-cyan-400" />
                布局模板
              </h2>
              <p className="text-xs text-slate-500 mt-1">点击模板应用到画布</p>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {templates.map((template) => (
                <TemplateCard
                  key={template.id}
                  template={template}
                  onApply={handleApplyTemplate}
                />
              ))}
            </div>
          </aside>
        )}

        {/* 中间画布区域 */}
        <main className="flex-1 flex flex-col overflow-hidden relative">
          {selectedElement && (
            <div className="absolute top-2 left-1/2 -translate-x-1/2 z-10 px-3 py-1.5 
              bg-slate-800/90 backdrop-blur-sm border border-slate-600 rounded-full 
              text-xs text-slate-300 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              已选中: {selectedElement.label}
              <span className="text-slate-500">({selectedElement.type})</span>
            </div>
          )}
          <Canvas />
        </main>

        {/* 右侧属性面板 */}
        <aside className="w-80 border-l border-slate-700/50 bg-slate-900/50 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-700/50">
            <Tabs
              value={activePanel}
              onChange={(val) => setActivePanel(val as any)}
              tabs={[
                { id: 'flex', label: 'Flex', icon: getPanelIcon('flex') },
                { id: 'grid', label: 'Grid', icon: getPanelIcon('grid') },
                { id: 'box', label: '盒模型', icon: getPanelIcon('box') },
                { id: 'code', label: '代码', icon: getPanelIcon('code') },
              ]}
            />
          </div>
          <div className="flex-1 overflow-y-auto">
            {renderActivePanel()}
          </div>
        </aside>
      </div>
    </div>
  );
};

export default EditorPage;
