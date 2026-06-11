import type {
  LayoutDocument,
  LayoutElement,
  ContainerElement,
  ItemElement,
} from '@/types/layout';
import { generateElementCSS, formatSizeUnit } from '@/utils/cssUtils';

export interface GeneratedCode {
  html: string;
  css: string;
  fullHtml: string;
}

interface CodeGenState {
  cssRules: string[];
  elementIndex: number;
}

export const generateCode = (document: LayoutDocument): GeneratedCode => {
  const state: CodeGenState = {
    cssRules: [],
    elementIndex: 0,
  };

  const html = generateElementHTML(document.rootContainer, state, 'container', true);
  const css = state.cssRules.join('\n\n');

  const fullHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${document.name}</title>
  <style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 20px;
}

${css}
  </style>
</head>
<body>
${html}
</body>
</html>`;

  return { html, css, fullHtml };
};

const generateElementHTML = (
  element: LayoutElement,
  state: CodeGenState,
  classNamePrefix: string = 'el',
  isRoot: boolean = false
): string => {
  const index = state.elementIndex++;
  const className = isRoot ? 'layout-root' : `${classNamePrefix}-${index}`;

  const cssSelector = isRoot ? '.layout-root' : `.${className}`;
  const cssRule = generateElementCSS(element, cssSelector, isRoot);
  state.cssRules.push(cssRule);

  if (element.type === 'container') {
    const container = element as ContainerElement;
    const childrenHTML = container.children
      .map((child, i) => generateElementHTML(child, state, `${classNamePrefix}-${index}-${i}`))
      .join('\n    ');

    return `<div class="${className}">
    ${childrenHTML}
</div>`;
  }

  const item = element as ItemElement;
  const content = item.content || item.label;

  return `<div class="${className}">${content}</div>`;
};

export const generateCodeWithMediaQueries = (
  document: LayoutDocument,
  breakpoints: { name: string; width: number; css?: string }[]
): GeneratedCode => {
  const baseCode = generateCode(document);

  const mediaQueryCSS = breakpoints
    .filter((bp) => bp.css)
    .map(
      (bp) => `@media (max-width: ${bp.width}px) {
  /* ${bp.name} 断点样式 */
${bp.css?.split('\n').map((line) => `  ${line}`).join('\n')}
}`
    )
    .join('\n\n');

  const cssWithMQ = baseCode.css + '\n\n' + mediaQueryCSS;
  const fullHtml = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${document.name}</title>
  <style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 20px;
}

${cssWithMQ}
  </style>
</head>
<body>
${baseCode.html}
</body>
</html>`;

  return {
    html: baseCode.html,
    css: cssWithMQ,
    fullHtml,
  };
};
