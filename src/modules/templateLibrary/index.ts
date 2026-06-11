import { templates } from './templates';
import type { LayoutTemplate } from '@/types/layout';

export * from './templates';
export { TemplateCard } from './TemplateCard';

export const getTemplateById = (id: string): LayoutTemplate | undefined => {
  return templates.find((t) => t.id === id);
};

export const getTemplatesByCategory = (category: string): LayoutTemplate[] => {
  return templates.filter((t) => t.category === category);
};

export const getCategories = (): string[] => {
  return Array.from(new Set(templates.map((t) => t.category)));
};

export const addTemplate = (template: LayoutTemplate): void => {
  templates.push(template);
};

export default templates;
