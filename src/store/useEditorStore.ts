import { create } from 'zustand';

interface EditorState {
  selectedElementId: string | null;
  activePanel: 'flex' | 'grid' | 'box' | 'code';
  showTemplates: boolean;
  showGrid: boolean;
  showElementLabels: boolean;
  zoom: number;
  isDragging: boolean;
  dragElementId: string | null;
  hoveredElementId: string | null;
  activeViewportPreset: string;
  theme: 'dark' | 'light';
}

interface EditorActions {
  selectElement: (id: string | null) => void;
  deselectElement: () => void;
  setActivePanel: (panel: EditorState['activePanel']) => void;
  toggleTemplates: () => void;
  setShowTemplates: (show: boolean) => void;
  toggleGrid: () => void;
  toggleElementLabels: () => void;
  setZoom: (zoom: number) => void;
  setIsDragging: (dragging: boolean) => void;
  setDragElementId: (id: string | null) => void;
  setHoveredElementId: (id: string | null) => void;
  setActiveViewportPreset: (preset: string) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;
}

export const useEditorStore = create<EditorState & EditorActions>((set) => ({
  selectedElementId: null,
  activePanel: 'flex',
  showTemplates: true,
  showGrid: true,
  showElementLabels: true,
  zoom: 1,
  isDragging: false,
  dragElementId: null,
  hoveredElementId: null,
  activeViewportPreset: 'desktop',
  theme: 'dark',

  selectElement: (id: string | null) => set({ selectedElementId: id }),
  deselectElement: () => set({ selectedElementId: null }),
  setActivePanel: (panel) => set({ activePanel: panel }),
  toggleTemplates: () => set((state) => ({ showTemplates: !state.showTemplates })),
  setShowTemplates: (show) => set({ showTemplates: show }),
  toggleGrid: () => set((state) => ({ showGrid: !state.showGrid })),
  toggleElementLabels: () => set((state) => ({ showElementLabels: !state.showElementLabels })),
  setZoom: (zoom) => set({ zoom: Math.max(0.25, Math.min(2, zoom)) }),
  setIsDragging: (dragging) => set({ isDragging: dragging }),
  setDragElementId: (id) => set({ dragElementId: id }),
  setHoveredElementId: (id) => set({ hoveredElementId: id }),
  setActiveViewportPreset: (preset) => set({ activeViewportPreset: preset }),
  setTheme: (theme) => set({ theme }),
  toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
}));
