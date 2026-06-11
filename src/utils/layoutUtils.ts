import type {
  LayoutElement,
  ContainerElement,
  ItemElement,
  LayoutDocument,
} from '@/types/layout';
import { generateId, createContainerElement, createItemElement } from '@/types/layout';

export const findElementById = (
  root: ContainerElement,
  id: string
): LayoutElement | null => {
  if (root.id === id) return root;

  for (const child of root.children) {
    if (child.id === id) return child;
    if (child.type === 'container') {
      const found = findElementById(child, id);
      if (found) return found;
    }
  }

  return null;
};

export const findParentContainer = (
  root: ContainerElement,
  elementId: string
): ContainerElement | null => {
  for (const child of root.children) {
    if (child.id === elementId) return root;
    if (child.type === 'container') {
      const found = findParentContainer(child, elementId);
      if (found) return found;
    }
  }
  return null;
};

export const findElementPath = (
  root: ContainerElement,
  elementId: string,
  path: string[] = []
): string[] => {
  if (root.id === elementId) return [...path, root.id];

  for (const child of root.children) {
    if (child.id === elementId) return [...path, root.id, child.id];
    if (child.type === 'container') {
      const found = findElementPath(child, elementId, [...path, root.id]);
      if (found.length > 0) return found;
    }
  }

  return [];
};

export const updateElementInTree = (
  root: ContainerElement,
  elementId: string,
  updater: (element: LayoutElement) => LayoutElement
): ContainerElement => {
  if (root.id === elementId) {
    return updater(root) as ContainerElement;
  }

  const updatedChildren = root.children.map((child) => {
    if (child.id === elementId) {
      return updater(child);
    }
    if (child.type === 'container') {
      return updateElementInTree(child, elementId, updater);
    }
    return child;
  });

  return { ...root, children: updatedChildren };
};

export const addChildToContainer = (
  root: ContainerElement,
  containerId: string,
  child: LayoutElement
): ContainerElement => {
  return updateElementInTree(root, containerId, (element) => {
    if (element.type !== 'container') return element;
    return {
      ...element,
      children: [...element.children, child],
    };
  });
};

export const removeElementFromTree = (
  root: ContainerElement,
  elementId: string
): ContainerElement => {
  const removeFromChildren = (container: ContainerElement): ContainerElement => {
    const filteredChildren = container.children
      .filter((child) => child.id !== elementId)
      .map((child) =>
        child.type === 'container' ? removeFromChildren(child) : child
      );
    return { ...container, children: filteredChildren };
  };

  return removeFromChildren(root);
};

export const moveElementInTree = (
  root: ContainerElement,
  elementId: string,
  targetContainerId: string,
  targetIndex: number
): ContainerElement => {
  const element = findElementById(root, elementId);
  if (!element || element.id === targetContainerId) return root;

  const elementPath = findElementPath(root, elementId);
  if (elementPath.includes(targetContainerId)) return root;

  let result = removeElementFromTree(root, elementId);
  result = addChildToContainerAt(result, targetContainerId, element, targetIndex);

  return result;
};

export const addChildToContainerAt = (
  root: ContainerElement,
  containerId: string,
  child: LayoutElement,
  index: number
): ContainerElement => {
  return updateElementInTree(root, containerId, (element) => {
    if (element.type !== 'container') return element;
    const newChildren = [...element.children];
    const insertIndex = Math.min(Math.max(0, index), newChildren.length);
    newChildren.splice(insertIndex, 0, child);
    return { ...element, children: newChildren };
  });
};

export const addNewItem = (
  root: ContainerElement,
  containerId: string,
  label?: string
): ContainerElement => {
  const newItem = createItemElement(label);
  return addChildToContainer(root, containerId, newItem);
};

export const addNewContainer = (
  root: ContainerElement,
  containerId: string,
  layoutType: 'flex' | 'grid' | 'block' = 'flex',
  label?: string
): ContainerElement => {
  const newContainer = createContainerElement(label, layoutType);
  return addChildToContainer(root, containerId, newContainer);
};

export const duplicateElement = (
  root: ContainerElement,
  elementId: string
): ContainerElement => {
  const element = findElementById(root, elementId);
  if (!element) return root;

  const duplicateWithNewIds = (el: LayoutElement): LayoutElement => {
    const newId = generateId();
    if (el.type === 'container') {
      return {
        ...el,
        id: newId,
        label: `${el.label} (Copy)`,
        children: el.children.map(duplicateWithNewIds),
      };
    }
    return {
      ...el,
      id: newId,
      label: `${el.label} (Copy)`,
    };
  };

  const duplicate = duplicateWithNewIds(element);
  const parent = findParentContainer(root, elementId);
  if (!parent) return root;

  const index = parent.children.findIndex((c) => c.id === elementId);
  return addChildToContainerAt(root, parent.id, duplicate, index + 1);
};

export const getAllElements = (root: ContainerElement): LayoutElement[] => {
  const elements: LayoutElement[] = [root];
  for (const child of root.children) {
    elements.push(child);
    if (child.type === 'container') {
      elements.push(...getAllElements(child));
    }
  }
  return elements;
};

export const collectItemsWithAreas = (
  container: ContainerElement
): Map<string, ItemElement> => {
  const areaMap = new Map<string, ItemElement>();
  for (const child of container.children) {
    if (child.type === 'item' && child.gridItemProps.gridArea) {
      areaMap.set(child.gridItemProps.gridArea, child);
    }
  }
  return areaMap;
};

export const getNextItemLabel = (container: ContainerElement, prefix: string = 'Item'): string => {
  let maxNum = 0;
  for (const child of container.children) {
    const match = child.label.match(new RegExp(`^${prefix}\\s*(\\d+)$`));
    if (match) {
      maxNum = Math.max(maxNum, parseInt(match[1], 10));
    }
  }
  return `${prefix} ${maxNum + 1}`;
};

export const deepCloneDocument = (doc: LayoutDocument): LayoutDocument => {
  const cloneElement = (el: LayoutElement): LayoutElement => {
    if (el.type === 'container') {
      return {
        ...el,
        styles: { ...el.styles },
        flexProps: { ...el.flexProps, gap: { ...el.flexProps.gap } },
        gridProps: {
          ...el.gridProps,
          gap: { ...el.gridProps.gap },
          rowGap: { ...el.gridProps.rowGap },
          columnGap: { ...el.gridProps.columnGap },
          gridTemplateAreas: el.gridProps.gridTemplateAreas.map((row) => [...row]),
        },
        children: el.children.map(cloneElement),
      };
    }
    return {
      ...el,
      styles: { ...el.styles },
      flexItemProps: { ...el.flexItemProps },
      gridItemProps: { ...el.gridItemProps },
    };
  };

  return {
    ...doc,
    id: generateId(),
    viewport: { ...doc.viewport },
    rootContainer: cloneElement(doc.rootContainer) as ContainerElement,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
};
