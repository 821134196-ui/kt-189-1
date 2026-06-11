import { useCallback, useRef } from 'react';
import { useLayoutStore } from '@/store/useLayoutStore';
import { useEditorStore } from '@/store/useEditorStore';
import { findParentContainer } from '@/utils/layoutUtils';

interface DragState {
  isDragging: boolean;
  dragElementId: string | null;
  dragOffset: { x: number; y: number };
  targetContainerId: string | null;
  targetIndex: number;
}

export const useDragDrop = () => {
  const { document, moveElement } = useLayoutStore();
  const {
    setIsDragging,
    setDragElementId,
    setHoveredElementId,
  } = useEditorStore();

  const dragState = useRef<DragState>({
    isDragging: false,
    dragElementId: null,
    dragOffset: { x: 0, y: 0 },
    targetContainerId: null,
    targetIndex: -1,
  });

  const handleDragStart = useCallback(
    (e: React.DragEvent, elementId: string) => {
      e.stopPropagation();
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', elementId);

      dragState.current = {
        isDragging: true,
        dragElementId: elementId,
        dragOffset: { x: 0, y: 0 },
        targetContainerId: null,
        targetIndex: -1,
      };

      setIsDragging(true);
      setDragElementId(elementId);
    },
    [setIsDragging, setDragElementId]
  );

  const handleDragEnd = useCallback(() => {
    const state = dragState.current;

    if (state.dragElementId && state.targetContainerId && state.targetIndex >= 0) {
      moveElement(state.dragElementId, state.targetContainerId, state.targetIndex);
    }

    dragState.current = {
      isDragging: false,
      dragElementId: null,
      dragOffset: { x: 0, y: 0 },
      targetContainerId: null,
      targetIndex: -1,
    };

    setIsDragging(false);
    setDragElementId(null);
    setHoveredElementId(null);
  }, [moveElement, setIsDragging, setDragElementId, setHoveredElementId]);

  const handleDragOver = useCallback(
    (e: React.DragEvent, containerId: string, childIndex: number = -1) => {
      e.preventDefault();
      e.stopPropagation();
      e.dataTransfer.dropEffect = 'move';

      const state = dragState.current;
      if (!state.dragElementId) return;

      const root = document.rootContainer;
      const parent = findParentContainer(root, state.dragElementId);

      if (state.dragElementId === containerId) return;

      if (parent) {
        const childPath = findParentContainer(root, containerId);
        if (childPath && childPath.id === state.dragElementId) return;
      }

      if (childIndex >= 0) {
        const container = findParentContainer(root, containerId);
        if (container && container.id === state.dragElementId) return;

        dragState.current.targetContainerId = container?.id || null;
        dragState.current.targetIndex = childIndex;
      } else {
        dragState.current.targetContainerId = containerId;
        dragState.current.targetIndex = 0;
      }

      setHoveredElementId(containerId);
    },
    [document, setHoveredElementId]
  );

  const handleDragLeave = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
      const x = e.clientX;
      const y = e.clientY;

      if (
        x < rect.left ||
        x > rect.right ||
        y < rect.top ||
        y > rect.bottom
      ) {
        setHoveredElementId(null);
      }
    },
    [setHoveredElementId]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      handleDragEnd();
    },
    [handleDragEnd]
  );

  return {
    handleDragStart,
    handleDragEnd,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  };
};
