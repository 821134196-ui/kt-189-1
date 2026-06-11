export interface SizeUnit {
  value: number;
  unit: 'px' | '%' | 'rem' | 'em' | 'fr' | 'auto' | 'vh' | 'vw';
}

export interface BoxEdges {
  top: number;
  right: number;
  bottom: number;
  left: number;
  unit: 'px' | '%' | 'rem' | 'em';
}

export interface BorderEdges {
  top: BorderStyle;
  right: BorderStyle;
  bottom: BorderStyle;
  left: BorderStyle;
}

export interface BorderStyle {
  width: number;
  style: 'none' | 'solid' | 'dashed' | 'dotted' | 'double';
  color: string;
}

export interface Viewport {
  width: number;
  height: number;
  name?: string;
}

export interface ElementStyles {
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

export interface FlexProperties {
  flexDirection: 'row' | 'row-reverse' | 'column' | 'column-reverse';
  flexWrap: 'nowrap' | 'wrap' | 'wrap-reverse';
  justifyContent: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly';
  alignItems: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  alignContent: 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'space-between' | 'space-around';
  gap: SizeUnit;
}

export interface FlexItemProperties {
  flexGrow: number;
  flexShrink: number;
  flexBasis: string;
  alignSelf: 'auto' | 'flex-start' | 'center' | 'flex-end' | 'stretch' | 'baseline';
  order: number;
}

export interface GridProperties {
  gridTemplateColumns: string;
  gridTemplateRows: string;
  gridTemplateAreas: string[][];
  gap: SizeUnit;
  rowGap: SizeUnit;
  columnGap: SizeUnit;
  justifyItems: 'start' | 'end' | 'center' | 'stretch';
  alignItems: 'start' | 'end' | 'center' | 'stretch';
  alignContent: 'start' | 'end' | 'center' | 'stretch' | 'space-between' | 'space-around' | 'space-evenly';
  justifyContent: 'start' | 'end' | 'center' | 'stretch' | 'space-between' | 'space-around' | 'space-evenly';
  gridAutoFlow: 'row' | 'column' | 'row dense' | 'column dense';
  gridAutoRows: string;
  gridAutoColumns: string;
}

export interface GridItemProperties {
  gridColumnStart: string;
  gridColumnEnd: string;
  gridRowStart: string;
  gridRowEnd: string;
  gridArea: string;
  justifySelf: 'auto' | 'start' | 'end' | 'center' | 'stretch';
  alignSelf: 'auto' | 'start' | 'end' | 'center' | 'stretch';
  order: number;
}

export interface BaseElement {
  id: string;
  type: 'container' | 'item';
  label: string;
  styles: ElementStyles;
}

export interface ContainerElement extends BaseElement {
  type: 'container';
  layoutType: 'flex' | 'grid' | 'block';
  flexProps: FlexProperties;
  gridProps: GridProperties;
  children: LayoutElement[];
}

export interface ItemElement extends BaseElement {
  type: 'item';
  flexItemProps: FlexItemProperties;
  gridItemProps: GridItemProperties;
  content: string;
}

export type LayoutElement = ContainerElement | ItemElement;

export interface LayoutDocument {
  id: string;
  name: string;
  viewport: Viewport;
  rootContainer: ContainerElement;
  createdAt: number;
  updatedAt: number;
}

export interface LayoutTemplate {
  id: string;
  name: string;
  description: string;
  category: 'classic' | 'dashboard' | 'card' | 'navigation';
  previewImage?: string;
  layout: Omit<LayoutDocument, 'id' | 'createdAt' | 'updatedAt'>;
}

export const createSizeUnit = (value: number = 0, unit: SizeUnit['unit'] = 'px'): SizeUnit => ({
  value, unit });

export const createBoxEdges = (value: number = 0, unit: BoxEdges['unit'] = 'px'): BoxEdges => ({
  top: value, right: value, bottom: value, left: value, unit });

export const createBorderEdges = (): BorderEdges => ({
  top: { width: 0, style: 'none', color: '#334155' },
  right: { width: 0, style: 'none', color: '#334155' },
  bottom: { width: 0, style: 'none', color: '#334155' },
  left: { width: 0, style: 'none', color: '#334155' },
});

export const createElementStyles = (): ElementStyles => ({
  width: '100%',
  height: '100%',
  minWidth: '0',
  minHeight: '0',
  margin: createBoxEdges(0),
  padding: createBoxEdges(16),
  border: createBorderEdges(),
  backgroundColor: '#1e293b',
  boxSizing: 'border-box',
});

export const createFlexProperties = (): FlexProperties => ({
  flexDirection: 'row',
  flexWrap: 'nowrap',
  justifyContent: 'flex-start',
  alignItems: 'stretch',
  alignContent: 'stretch',
  gap: createSizeUnit(8),
});

export const createFlexItemProperties = (): FlexItemProperties => ({
  flexGrow: 0,
  flexShrink: 1,
  flexBasis: 'auto',
  alignSelf: 'auto',
  order: 0,
});

export const createGridProperties = (): GridProperties => ({
  gridTemplateColumns: 'repeat(3, 1fr)',
  gridTemplateRows: 'auto',
  gridTemplateAreas: [],
  gap: createSizeUnit(8),
  rowGap: createSizeUnit(8),
  columnGap: createSizeUnit(8),
  justifyItems: 'stretch',
  alignItems: 'stretch',
  alignContent: 'stretch',
  justifyContent: 'start',
  gridAutoFlow: 'row',
  gridAutoRows: 'auto',
  gridAutoColumns: 'auto',
});

export const createGridItemProperties = (): GridItemProperties => ({
  gridColumnStart: 'auto',
  gridColumnEnd: 'auto',
  gridRowStart: 'auto',
  gridRowEnd: 'auto',
  gridArea: '',
  justifySelf: 'auto',
  alignSelf: 'auto',
  order: 0,
});

export const generateId = (): string => {
  return Math.random().toString(36).substring(2, 11);
};

export const createContainerElement = (
  label: string = 'Container',
  layoutType: ContainerElement['layoutType'] = 'flex'
): ContainerElement => ({
  id: generateId(),
  type: 'container',
  label,
  styles: createElementStyles(),
  layoutType,
  flexProps: createFlexProperties(),
  gridProps: createGridProperties(),
  children: [],
});

export const createItemElement = (label: string = 'Item', content: string = ''): ItemElement => ({
  id: generateId(),
  type: 'item',
  label,
  styles: {
    ...createElementStyles(),
    width: 'auto',
    height: 'auto',
    backgroundColor: '#334155',
  },
  flexItemProps: createFlexItemProperties(),
  gridItemProps: createGridItemProperties(),
  content,
});

export const createLayoutDocument = (name: string = 'Untitled'): LayoutDocument => ({
  id: generateId(),
  name,
  viewport: { width: 1200, height: 800, name: 'Desktop' },
  rootContainer: createContainerElement('Root', 'flex'),
  createdAt: Date.now(),
  updatedAt: Date.now(),
});
