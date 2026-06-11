import type {
  SizeUnit,
  BoxEdges,
  BorderEdges,
  ElementStyles,
  FlexProperties,
  GridProperties,
  FlexItemProperties,
  GridItemProperties,
  ContainerElement,
  ItemElement,
  LayoutElement,
} from '@/types/layout';

export const formatSizeUnit = (size: SizeUnit): string => {
  if (size.unit === 'auto') return 'auto';
  return `${size.value}${size.unit}`;
};

export const formatBoxEdges = (edges: BoxEdges): string => {
  const { top, right, bottom, left, unit } = edges;
  if (top === right && right === bottom && bottom === left) {
    return `${top}${unit}`;
  }
  if (top === bottom && right === left) {
    return `${top}${unit} ${right}${unit}`;
  }
  if (right === left) {
    return `${top}${unit} ${right}${unit} ${bottom}${unit}`;
  }
  return `${top}${unit} ${right}${unit} ${bottom}${unit} ${left}${unit}`;
};

export const formatBorderEdges = (border: BorderEdges): string => {
  const { top, right, bottom, left } = border;
  const allSame =
    top.width === right.width &&
    top.width === bottom.width &&
    top.width === left.width &&
    top.style === right.style &&
    top.style === bottom.style &&
    top.style === left.style &&
    top.color === right.color &&
    top.color === bottom.color &&
    top.color === left.color;

  if (allSame) {
    if (top.style === 'none' || top.width === 0) return 'none';
    return `${top.width}px ${top.style} ${top.color}`;
  }

  return '';
};

export const generateElementStyleObject = (
  element: LayoutElement,
  isRoot: boolean = false
): React.CSSProperties => {
  const styles: React.CSSProperties = {};
  const { styles: elementStyles } = element;

  if (!isRoot) {
    styles.width = elementStyles.width;
    styles.height = elementStyles.height;
  }

  styles.minWidth = elementStyles.minWidth;
  styles.minHeight = elementStyles.minHeight;
  styles.margin = formatBoxEdges(elementStyles.margin);
  styles.padding = formatBoxEdges(elementStyles.padding);
  styles.backgroundColor = elementStyles.backgroundColor;
  styles.boxSizing = elementStyles.boxSizing;

  const borderValue = formatBorderEdges(elementStyles.border);
  if (borderValue && borderValue !== 'none') {
    styles.border = borderValue;
  }

  if (element.type === 'container') {
    applyContainerStyles(styles, element);
  } else {
    applyItemStyles(styles, element);
  }

  return styles;
};

const applyContainerStyles = (
  styles: React.CSSProperties,
  container: ContainerElement
): void => {
  if (container.layoutType === 'flex') {
    styles.display = 'flex';
    applyFlexContainerStyles(styles, container.flexProps);
  } else if (container.layoutType === 'grid') {
    styles.display = 'grid';
    applyGridContainerStyles(styles, container.gridProps);
  }
};

const applyFlexContainerStyles = (
  styles: React.CSSProperties,
  flexProps: FlexProperties
): void => {
  styles.flexDirection = flexProps.flexDirection;
  styles.flexWrap = flexProps.flexWrap;
  styles.justifyContent = flexProps.justifyContent;
  styles.alignItems = flexProps.alignItems;
  styles.alignContent = flexProps.alignContent;
  styles.gap = formatSizeUnit(flexProps.gap);
};

const applyGridContainerStyles = (
  styles: React.CSSProperties,
  gridProps: GridProperties
): void => {
  styles.gridTemplateColumns = gridProps.gridTemplateColumns;
  styles.gridTemplateRows = gridProps.gridTemplateRows;
  styles.rowGap = formatSizeUnit(gridProps.rowGap);
  styles.columnGap = formatSizeUnit(gridProps.columnGap);
  styles.justifyItems = gridProps.justifyItems;
  styles.alignItems = gridProps.alignItems;
  styles.alignContent = gridProps.alignContent;
  styles.justifyContent = gridProps.justifyContent;
  styles.gridAutoFlow = gridProps.gridAutoFlow;
  styles.gridAutoRows = gridProps.gridAutoRows;
  styles.gridAutoColumns = gridProps.gridAutoColumns;

  if (gridProps.gridTemplateAreas && gridProps.gridTemplateAreas.length > 0) {
    styles.gridTemplateAreas = gridProps.gridTemplateAreas
      .map((row) => `"${row.join(' ')}"`)
      .join('\n');
  }
};

const applyItemStyles = (
  styles: React.CSSProperties,
  item: ItemElement
): void => {
  const { flexItemProps, gridItemProps } = item;

  styles.flexGrow = flexItemProps.flexGrow;
  styles.flexShrink = flexItemProps.flexShrink;
  styles.flexBasis = flexItemProps.flexBasis;
  if (flexItemProps.alignSelf !== 'auto') {
    styles.alignSelf = flexItemProps.alignSelf;
  }
  if (flexItemProps.order !== 0) {
    styles.order = flexItemProps.order;
  }

  if (gridItemProps.gridArea) {
    styles.gridArea = gridItemProps.gridArea;
  }
  if (gridItemProps.gridColumnStart !== 'auto') {
    styles.gridColumnStart = gridItemProps.gridColumnStart;
  }
  if (gridItemProps.gridColumnEnd !== 'auto') {
    styles.gridColumnEnd = gridItemProps.gridColumnEnd;
  }
  if (gridItemProps.gridRowStart !== 'auto') {
    styles.gridRowStart = gridItemProps.gridRowStart;
  }
  if (gridItemProps.gridRowEnd !== 'auto') {
    styles.gridRowEnd = gridItemProps.gridRowEnd;
  }
  if (gridItemProps.justifySelf !== 'auto') {
    styles.justifySelf = gridItemProps.justifySelf;
  }
  if (gridItemProps.alignSelf !== 'auto') {
    styles.alignSelf = gridItemProps.alignSelf;
  }
  if (gridItemProps.order !== 0 && styles.order === undefined) {
    styles.order = gridItemProps.order;
  }
};

export const generateElementCSS = (
  element: LayoutElement,
  selector: string,
  isRoot: boolean = false
): string => {
  const lines: string[] = [];
  lines.push(`${selector} {`);

  const { styles: elementStyles } = element;

  if (!isRoot) {
    if (elementStyles.width) lines.push(`  width: ${elementStyles.width};`);
    if (elementStyles.height) lines.push(`  height: ${elementStyles.height};`);
  }
  if (elementStyles.minWidth && elementStyles.minWidth !== '0') {
    lines.push(`  min-width: ${elementStyles.minWidth};`);
  }
  if (elementStyles.minHeight && elementStyles.minHeight !== '0') {
    lines.push(`  min-height: ${elementStyles.minHeight};`);
  }

  const margin = formatBoxEdges(elementStyles.margin);
  if (margin !== '0px') lines.push(`  margin: ${margin};`);

  const padding = formatBoxEdges(elementStyles.padding);
  if (padding !== '0px') lines.push(`  padding: ${padding};`);

  const border = formatBorderEdges(elementStyles.border);
  if (border && border !== 'none') {
    lines.push(`  border: ${border};`);
  }

  lines.push(`  background-color: ${elementStyles.backgroundColor};`);
  lines.push(`  box-sizing: ${elementStyles.boxSizing};`);

  if (element.type === 'container') {
    generateContainerCSS(lines, element);
  } else {
    generateItemCSS(lines, element);
  }

  lines.push('}');
  return lines.join('\n');
};

const generateContainerCSS = (lines: string[], container: ContainerElement): void => {
  if (container.layoutType === 'flex') {
    lines.push('  display: flex;');
    generateFlexContainerCSS(lines, container.flexProps);
  } else if (container.layoutType === 'grid') {
    lines.push('  display: grid;');
    generateGridContainerCSS(lines, container.gridProps);
  }
};

const generateFlexContainerCSS = (lines: string[], flexProps: FlexProperties): void => {
  lines.push(`  flex-direction: ${flexProps.flexDirection};`);
  lines.push(`  flex-wrap: ${flexProps.flexWrap};`);
  lines.push(`  justify-content: ${flexProps.justifyContent};`);
  lines.push(`  align-items: ${flexProps.alignItems};`);
  lines.push(`  align-content: ${flexProps.alignContent};`);
  lines.push(`  gap: ${formatSizeUnit(flexProps.gap)};`);
};

const generateGridContainerCSS = (lines: string[], gridProps: GridProperties): void => {
  lines.push(`  grid-template-columns: ${gridProps.gridTemplateColumns};`);
  lines.push(`  grid-template-rows: ${gridProps.gridTemplateRows};`);
  lines.push(`  row-gap: ${formatSizeUnit(gridProps.rowGap)};`);
  lines.push(`  column-gap: ${formatSizeUnit(gridProps.columnGap)};`);
  lines.push(`  justify-items: ${gridProps.justifyItems};`);
  lines.push(`  align-items: ${gridProps.alignItems};`);
  lines.push(`  align-content: ${gridProps.alignContent};`);
  lines.push(`  justify-content: ${gridProps.justifyContent};`);
  lines.push(`  grid-auto-flow: ${gridProps.gridAutoFlow};`);
  if (gridProps.gridAutoRows !== 'auto') {
    lines.push(`  grid-auto-rows: ${gridProps.gridAutoRows};`);
  }
  if (gridProps.gridAutoColumns !== 'auto') {
    lines.push(`  grid-auto-columns: ${gridProps.gridAutoColumns};`);
  }
  if (gridProps.gridTemplateAreas && gridProps.gridTemplateAreas.length > 0) {
    const areas = gridProps.gridTemplateAreas
      .map((row) => `  grid-template-areas: "${row.join(' ')}";`)
      .join('\n');
    lines.push(areas);
  }
};

const generateItemCSS = (lines: string[], item: ItemElement): void => {
  const { flexItemProps, gridItemProps } = item;

  if (flexItemProps.flexGrow !== 0) {
    lines.push(`  flex-grow: ${flexItemProps.flexGrow};`);
  }
  if (flexItemProps.flexShrink !== 1) {
    lines.push(`  flex-shrink: ${flexItemProps.flexShrink};`);
  }
  if (flexItemProps.flexBasis !== 'auto') {
    lines.push(`  flex-basis: ${flexItemProps.flexBasis};`);
  }
  if (flexItemProps.alignSelf !== 'auto') {
    lines.push(`  align-self: ${flexItemProps.alignSelf};`);
  }
  if (flexItemProps.order !== 0) {
    lines.push(`  order: ${flexItemProps.order};`);
  }

  if (gridItemProps.gridArea) {
    lines.push(`  grid-area: ${gridItemProps.gridArea};`);
  }
  if (gridItemProps.gridColumnStart !== 'auto') {
    lines.push(`  grid-column-start: ${gridItemProps.gridColumnStart};`);
  }
  if (gridItemProps.gridColumnEnd !== 'auto') {
    lines.push(`  grid-column-end: ${gridItemProps.gridColumnEnd};`);
  }
  if (gridItemProps.gridRowStart !== 'auto') {
    lines.push(`  grid-row-start: ${gridItemProps.gridRowStart};`);
  }
  if (gridItemProps.gridRowEnd !== 'auto') {
    lines.push(`  grid-row-end: ${gridItemProps.gridRowEnd};`);
  }
  if (gridItemProps.justifySelf !== 'auto') {
    lines.push(`  justify-self: ${gridItemProps.justifySelf};`);
  }
  if (gridItemProps.alignSelf !== 'auto') {
    lines.push(`  align-self: ${gridItemProps.alignSelf};`);
  }
};
