import { create } from 'zustand';
import type {
  LayoutDocument,
  LayoutElement,
  ContainerElement,
  FlexProperties,
  GridProperties,
  FlexItemProperties,
  GridItemProperties,
  ElementStyles,
  Viewport,
} from '@/types/layout';
import {
  createLayoutDocument,
  createItemElement,
  createContainerElement,
  generateId,
} from '@/types/layout';
import {
  updateElementInTree,
  addNewItem,
  addNewContainer,
  removeElementFromTree,
  duplicateElement,
  moveElementInTree,
  findElementById,
  deepCloneDocument,
} from '@/utils/layoutUtils';

interface LayoutState {
  document: LayoutDocument;
  history: LayoutDocument[];
  historyIndex: number;
  maxHistory: number;
}

interface LayoutActions {
  setDocument: (doc: LayoutDocument) => void;
  updateViewport: (viewport: Viewport) => void;
  updateElement: (elementId: string, updater: (element: LayoutElement) => LayoutElement) => void;
  updateElementStyles: (elementId: string, styles: Partial<ElementStyles>) => void;
  updateFlexProps: (elementId: string, props: Partial<FlexProperties>) => void;
  updateGridProps: (elementId: string, props: Partial<GridProperties>) => void;
  updateFlexItemProps: (elementId: string, props: Partial<FlexItemProperties>) => void;
  updateGridItemProps: (elementId: string, props: Partial<GridItemProperties>) => void;
  updateLayoutType: (elementId: string, layoutType: 'flex' | 'grid' | 'block') => void;
  addItem: (containerId: string, label?: string) => void;
  addContainer: (containerId: string, layoutType?: 'flex' | 'grid' | 'block', label?: string) => void;
  removeElement: (elementId: string) => void;
  duplicateElement: (elementId: string) => void;
  moveElement: (elementId: string, targetContainerId: string, targetIndex: number) => void;
  getElement: (elementId: string) => LayoutElement | null;
  undo: () => void;
  redo: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
  saveToHistory: () => void;
  reset: () => void;
  applyTemplate: (template: Omit<LayoutDocument, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

const initialDocument = createLayoutDocument('My Layout');

export const useLayoutStore = create<LayoutState & LayoutActions>((set, get) => ({
  document: initialDocument,
  history: [initialDocument],
  historyIndex: 0,
  maxHistory: 50,

  setDocument: (doc: LayoutDocument) => {
    set({ document: doc });
    get().saveToHistory();
  },

  updateViewport: (viewport: Viewport) => {
    set((state) => ({
      document: {
        ...state.document,
        viewport,
        updatedAt: Date.now(),
      },
    }));
    get().saveToHistory();
  },

  updateElement: (elementId: string, updater: (element: LayoutElement) => LayoutElement) => {
    set((state) => ({
      document: {
        ...state.document,
        rootContainer: updateElementInTree(state.document.rootContainer, elementId, updater),
        updatedAt: Date.now(),
      },
    }));
    get().saveToHistory();
  },

  updateElementStyles: (elementId: string, styles: Partial<ElementStyles>) => {
    get().updateElement(elementId, (el) => ({
      ...el,
      styles: { ...el.styles, ...styles },
    }));
  },

  updateFlexProps: (elementId: string, props: Partial<FlexProperties>) => {
    get().updateElement(elementId, (el) => {
      if (el.type !== 'container') return el;
      return {
        ...el,
        flexProps: { ...el.flexProps, ...props },
      };
    });
  },

  updateGridProps: (elementId: string, props: Partial<GridProperties>) => {
    get().updateElement(elementId, (el) => {
      if (el.type !== 'container') return el;
      return {
        ...el,
        gridProps: { ...el.gridProps, ...props },
      };
    });
  },

  updateFlexItemProps: (elementId: string, props: Partial<FlexItemProperties>) => {
    get().updateElement(elementId, (el) => {
      if (el.type !== 'item') return el;
      return {
        ...el,
        flexItemProps: { ...el.flexItemProps, ...props },
      };
    });
  },

  updateGridItemProps: (elementId: string, props: Partial<GridItemProperties>) => {
    get().updateElement(elementId, (el) => {
      if (el.type !== 'item') return el;
      return {
        ...el,
        gridItemProps: { ...el.gridItemProps, ...props },
      };
    });
  },

  updateLayoutType: (elementId: string, layoutType: 'flex' | 'grid' | 'block') => {
    get().updateElement(elementId, (el) => {
      if (el.type !== 'container') return el;
      return { ...el, layoutType };
    });
  },

  addItem: (containerId: string, label?: string) => {
    set((state) => ({
      document: {
        ...state.document,
        rootContainer: addNewItem(state.document.rootContainer, containerId, label),
        updatedAt: Date.now(),
      },
    }));
    get().saveToHistory();
  },

  addContainer: (containerId: string, layoutType: 'flex' | 'grid' | 'block' = 'flex', label?: string) => {
    set((state) => ({
      document: {
        ...state.document,
        rootContainer: addNewContainer(state.document.rootContainer, containerId, layoutType, label),
        updatedAt: Date.now(),
      },
    }));
    get().saveToHistory();
  },

  removeElement: (elementId: string) => {
    if (elementId === get().document.rootContainer.id) return;
    set((state) => ({
      document: {
        ...state.document,
        rootContainer: removeElementFromTree(state.document.rootContainer, elementId),
        updatedAt: Date.now(),
      },
    }));
    get().saveToHistory();
  },

  duplicateElement: (elementId: string) => {
    set((state) => ({
      document: {
        ...state.document,
        rootContainer: duplicateElement(state.document.rootContainer, elementId),
        updatedAt: Date.now(),
      },
    }));
    get().saveToHistory();
  },

  moveElement: (elementId: string, targetContainerId: string, targetIndex: number) => {
    set((state) => ({
      document: {
        ...state.document,
        rootContainer: moveElementInTree(
          state.document.rootContainer,
          elementId,
          targetContainerId,
          targetIndex
        ),
        updatedAt: Date.now(),
      },
    }));
    get().saveToHistory();
  },

  getElement: (elementId: string) => {
    return findElementById(get().document.rootContainer, elementId);
  },

  saveToHistory: () => {
    set((state) => {
      const newHistory = state.history.slice(0, state.historyIndex + 1);
      const clonedDoc = deepCloneDocument(state.document);
      newHistory.push(clonedDoc);
      if (newHistory.length > state.maxHistory) {
        newHistory.shift();
      }
      return {
        history: newHistory,
        historyIndex: newHistory.length - 1,
      };
    });
  },

  undo: () => {
    set((state) => {
      if (state.historyIndex <= 0) return state;
      const newIndex = state.historyIndex - 1;
      return {
        historyIndex: newIndex,
        document: deepCloneDocument(state.history[newIndex]),
      };
    });
  },

  redo: () => {
    set((state) => {
      if (state.historyIndex >= state.history.length - 1) return state;
      const newIndex = state.historyIndex + 1;
      return {
        historyIndex: newIndex,
        document: deepCloneDocument(state.history[newIndex]),
      };
    });
  },

  canUndo: () => get().historyIndex > 0,
  canRedo: () => get().historyIndex < get().history.length - 1,

  reset: () => {
    const newDoc = createLayoutDocument('My Layout');
    set({
      document: newDoc,
      history: [newDoc],
      historyIndex: 0,
    });
  },

  applyTemplate: (template: Omit<LayoutDocument, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newDoc: LayoutDocument = {
      ...template,
      id: generateId(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    set({
      document: newDoc,
      history: [newDoc],
      historyIndex: 0,
    });
  },
}));
