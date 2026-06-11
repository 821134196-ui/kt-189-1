## 1. 架构设计

```mermaid
graph TD
    subgraph "应用层"
        A["主应用 App.tsx"]
        B["布局编辑器 LayoutEditor"]
    end
    
    subgraph "页面组件层"
        C["Toolbar 顶部工具栏"]
        D["Canvas 画布区域"]
        E["PropertyPanel 右侧属性面板"]
        F["TemplatePanel 左侧模板面板"]
    end
    
    subgraph "模块组件层"
        G["FlexPanel Flex属性面板"]
        H["GridPanel Grid属性面板"]
        I["BoxModelEditor 盒模型编辑器"]
        J["CodeGenerator 代码生成器"]
        K["ViewportSelector 视口选择器"]
    end
    
    subgraph "状态管理层 (Zustand)"
        L["useLayoutStore 布局状态"]
        M["useEditorStore 编辑器状态"]
    end
    
    subgraph "数据模型层"
        N["Layout Schema 布局数据结构"]
        O["Template Library 模板库"]
    end
    
    A --> B
    B --> C & D & E & F
    E --> G & H & I & J
    C --> K
    L --> B
    M --> B
    N --> L
    O --> F
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript@5 + Vite@5
- **样式方案**：TailwindCSS@3 + CSS Variables
- **状态管理**：Zustand
- **图标库**：lucide-react
- **拖拽交互**：原生 HTML5 Drag & Drop API + 自定义拖拽逻辑
- **代码高亮**：prismjs 或 shiki

## 3. 目录结构

```
src/
├── types/                    # 类型定义
│   └── layout.ts            # 布局数据模型 Schema
├── store/                    # Zustand 状态管理
│   ├── useLayoutStore.ts    # 布局数据状态
│   └── useEditorStore.ts    # 编辑器 UI 状态
├── modules/                  # 功能模块
│   ├── canvas/              # 画布渲染模块
│   │   ├── Canvas.tsx
│   │   ├── CanvasElement.tsx
│   │   └── useDragDrop.ts   # 拖拽逻辑 Hook
│   ├── flexPanel/           # Flex 属性面板
│   │   ├── FlexPanel.tsx
│   │   └── FlexControls.tsx
│   ├── gridPanel/           # Grid 属性面板
│   │   ├── GridPanel.tsx
│   │   └── GridAreaEditor.tsx
│   ├── boxModel/            # 盒模型编辑器
│   │   ├── BoxModelEditor.tsx
│   │   └── BoxModelVisualizer.tsx
│   ├── codeGenerator/       # 代码生成器
│   │   ├── CodeGenerator.tsx
│   │   └── generateCode.ts  # 代码生成逻辑
│   ├── templateLibrary/     # 模板库
│   │   ├── index.ts         # 模板导出入口
│   │   ├── templates.ts     # 预设模板数据
│   │   └── TemplateCard.tsx
│   └── responsive/          # 响应式预览
│       ├── ViewportSelector.tsx
│       └── MediaQueryEditor.tsx
├── components/               # 通用组件
│   ├── Slider.tsx
│   ├── NumberInput.tsx
│   ├── Tabs.tsx
│   └── ColorPicker.tsx
├── hooks/                    # 自定义 Hooks
│   ├── useElementSelection.ts
│   └── useClipboard.ts
├── utils/                    # 工具函数
│   ├── cssUtils.ts          # CSS 相关工具
│   └── domUtils.ts          # DOM 操作工具
├── pages/                    # 页面
│   └── EditorPage.tsx       # 主编辑器页面
├── App.tsx
├── main.tsx
└── index.css
```

## 4. 数据模型 Schema

### 4.1 LayoutDocument (布局文档)
```typescript
interface LayoutDocument {
  id: string;
  name: string;
  viewport: Viewport;
  rootContainer: ContainerElement;
  createdAt: number;
  updatedAt: number;
}
```

### 4.2 BaseElement (基础元素)
```typescript
interface BaseElement {
  id: string;
  type: 'container' | 'item';
  label: string;
  styles: ElementStyles;
}
```

### 4.3 ContainerElement (容器元素)
```typescript
interface ContainerElement extends BaseElement {
  type: 'container';
  layoutType: 'flex' | 'grid' | 'block';
  flexProps: FlexProperties;
  gridProps: GridProperties;
  children: LayoutElement[];
}
```

### 4.4 ItemElement (子元素)
```typescript
interface ItemElement extends BaseElement {
  type: 'item';
  flexItemProps: FlexItemProperties;
  gridItemProps: GridItemProperties;
  content: string;
}
```

### 4.5 ElementStyles (元素样式)
```typescript
interface ElementStyles {
  width: string;
  height: string;
  minWidth: string;
  minHeight: string;
  margin: BoxEdges;
  padding: BoxEdges;
  border: BorderEdges;
  backgroundColor: string;
  boxSizing: 'content-box' | 'border-box';
}
```

### 4.6 FlexProperties (Flex 容器属性)
```typescript
interface FlexProperties {
  flexDirection: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  flexWrap: 'nowrap' | 'wrap' | 'wrap-reverse';
  justifyContent: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
  alignItems: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  alignContent: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'space-between' | 'space-around';
  gap: SizeUnit;
}
```

### 4.7 GridProperties (Grid 容器属性)
```typescript
interface GridProperties {
  gridTemplateColumns: string;
  gridTemplateRows: string;
  gridTemplateAreas: string[][];
  gap: SizeUnit;
  rowGap: SizeUnit;
  columnGap: SizeUnit;
  justifyItems: 'start' | 'end' | 'center' | 'stretch';
  alignItems: 'start' | 'end' | 'center' | 'stretch';
  justifyItems: 'start' | 'end' | 'center' | 'stretch';
  alignContent: 'start' | 'end' | 'center' | 'stretch' | 'space-between' | 'space-around' | 'space-evenly';
  justifyContent: 'start' | 'end' | 'center' | 'stretch' | 'space-between' | 'space-around' | 'space-evenly';
  gridAutoFlow: 'row' | 'column' | 'row dense' | 'column dense';
}
```

### 4.8 模板扩展点

新增布局模板只需在 `src/modules/templateLibrary/templates.ts` 中添加符合 `LayoutTemplate` 接口的对象：

```typescript
interface LayoutTemplate {
  id: string;
  name: string;
  description: string;
  category: 'classic' | 'dashboard' | 'card' | 'navigation';
  previewImage?: string;
  layout: Omit<LayoutDocument, 'id' | 'createdAt' | 'updatedAt'>;
}

// 新增模板示例：
export const newTemplate: LayoutTemplate = {
  id: 'my-custom-layout',
  name: '自定义布局',
  description: '描述这个布局的用途',
  category: 'classic',
  layout: {
    name: '自定义布局',
    viewport: { width: 1200, height: 800 },
    rootContainer: {
      // 完整的容器结构...
    }
  }
};

// 然后在 templates 数组中导出即可
export const templates: LayoutTemplate[] = [
  holyGrail,
  doubleWing,
  dashboard,
  cardGrid,
  newTemplate, // 新增的模板
];
```

## 5. 核心模块职责

| 模块 | 职责 | 关键文件 |
|------|------|----------|
| 数据模型 | 定义完整的布局 Schema，确保类型安全 | [types/layout.ts](file:///c:/0601solocoder/kt-189-1/src/types/layout.ts) |
| 状态管理 | 管理布局数据和编辑器状态，支持撤销/重做 | [store/useLayoutStore.ts](file:///c:/0601solocoder/kt-189-1/src/store/useLayoutStore.ts) |
| 画布渲染 | 解析布局数据，渲染可视化元素，处理拖拽 | [modules/canvas/Canvas.tsx](file:///c:/0601solocoder/kt-189-1/src/modules/canvas/Canvas.tsx) |
| Flex 面板 | 提供 Flex 容器和子项属性的可视化调节 | [modules/flexPanel/FlexPanel.tsx](file:///c:/0601solocoder/kt-189-1/src/modules/flexPanel/FlexPanel.tsx) |
| Grid 面板 | 提供 Grid 模板编辑、区域命名、拖拽分配 | [modules/gridPanel/GridPanel.tsx](file:///c:/0601solocoder/kt-189-1/src/modules/gridPanel/GridPanel.tsx) |
| 盒模型编辑器 | 可视化编辑 margin/padding/border | [modules/boxModel/BoxModelEditor.tsx](file:///c:/0601solocoder/kt-189-1/src/modules/boxModel/BoxModelEditor.tsx) |
| 代码生成器 | 将布局数据转换为 HTML + CSS 代码 | [modules/codeGenerator/generateCode.ts](file:///c:/0601solocoder/kt-189-1/src/modules/codeGenerator/generateCode.ts) |
| 模板库 | 提供预设模板，支持一键应用 | [modules/templateLibrary/index.ts](file:///c:/0601solocoder/kt-189-1/src/modules/templateLibrary/index.ts) |
| 响应式预览 | 多视口切换，媒体查询编辑 | [modules/responsive/ViewportSelector.tsx](file:///c:/0601solocoder/kt-189-1/src/modules/responsive/ViewportSelector.tsx) |
