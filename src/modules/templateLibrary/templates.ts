import type { LayoutTemplate, ContainerElement, ItemElement } from '@/types/layout';
import { createBoxEdges, createSizeUnit } from '@/types/layout';

const generateId = (): string => Math.random().toString(36).substring(2, 11);

const createItemWithContent = (
  label: string,
  content: string,
  gridArea?: string,
  bgColor: string = '#334155'
): ItemElement => ({
  id: generateId(),
  type: 'item',
  label,
  content,
  styles: {
    width: 'auto',
    height: 'auto',
    minWidth: '0',
    minHeight: '0',
    margin: createBoxEdges(0),
    padding: createBoxEdges(16),
    border: {
      top: { width: 0, style: 'none', color: '#334155' },
      right: { width: 0, style: 'none', color: '#334155' },
      bottom: { width: 0, style: 'none', color: '#334155' },
      left: { width: 0, style: 'none', color: '#334155' },
    },
    backgroundColor: bgColor,
    boxSizing: 'border-box',
  },
  flexItemProps: {
    flexGrow: 0,
    flexShrink: 1,
    flexBasis: 'auto',
    alignSelf: 'auto',
    order: 0,
  },
  gridItemProps: {
    gridColumnStart: 'auto',
    gridColumnEnd: 'auto',
    gridRowStart: 'auto',
    gridRowEnd: 'auto',
    gridArea: gridArea || '',
    justifySelf: 'auto',
    alignSelf: 'auto',
    order: 0,
  },
});

const createContainer = (
  label: string,
  layoutType: 'flex' | 'grid' | 'block',
  children: (ContainerElement | ItemElement)[],
  flexOverrides?: Partial<any>,
  gridOverrides?: Partial<any>
): ContainerElement => ({
  id: generateId(),
  type: 'container',
  label,
  styles: {
    width: '100%',
    height: '100%',
    minWidth: '0',
    minHeight: '0',
    margin: createBoxEdges(0),
    padding: createBoxEdges(16),
    border: {
      top: { width: 0, style: 'none', color: '#334155' },
      right: { width: 0, style: 'none', color: '#334155' },
      bottom: { width: 0, style: 'none', color: '#334155' },
      left: { width: 0, style: 'none', color: '#334155' },
    },
    backgroundColor: '#1e293b',
    boxSizing: 'border-box',
  },
  layoutType,
  flexProps: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
    alignContent: 'stretch',
    gap: createSizeUnit(8),
    ...flexOverrides,
  },
  gridProps: {
    gridTemplateColumns: 'repeat(3, 1fr)',
    gridTemplateRows: 'auto',
    gridTemplateAreas: [] as string[][],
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
    ...gridOverrides,
  },
  children,
});

export const holyGrail: LayoutTemplate = {
  id: 'holy-grail',
  name: '圣杯布局',
  description: '经典的三栏布局，头部、主体（左侧边栏+主内容+右侧边栏）、底部',
  category: 'classic',
  layout: {
    name: '圣杯布局',
    viewport: { width: 1200, height: 800, name: 'Desktop' },
    rootContainer: createContainer(
      'Root',
      'flex',
      [
        createItemWithContent('Header', 'Header', 'header', '#0ea5e9'),
        createContainer(
          'Main',
          'flex',
          [
            createItemWithContent('Left Sidebar', 'Left Sidebar', 'left', '#8b5cf6'),
            createItemWithContent('Main Content', 'Main Content', 'main', '#10b981'),
            createItemWithContent('Right Sidebar', 'Right Sidebar', 'right', '#f59e0b'),
          ],
          {
            flexDirection: 'row',
            justifyContent: 'space-between',
            gap: createSizeUnit(16),
          }
        ),
        createItemWithContent('Footer', 'Footer', 'footer', '#ef4444'),
      ],
      {
        flexDirection: 'column',
        gap: createSizeUnit(16),
      }
    ),
  },
};

export const doubleWing: LayoutTemplate = {
  id: 'double-wing',
  name: '双飞翼布局',
  description: '淘宝经典布局，中间列优先渲染，左右翼通过负边距定位',
  category: 'classic',
  layout: {
    name: '双飞翼布局',
    viewport: { width: 1200, height: 800, name: 'Desktop' },
    rootContainer: createContainer(
      'Root',
      'flex',
      [
        createItemWithContent('Header', 'Header', '', '#0ea5e9'),
        createContainer(
          'Content Wrapper',
          'flex',
          [
            createItemWithContent('Left Column', 'Left', '', '#8b5cf6'),
            createContainer(
              'Main Wrapper',
              'flex',
              [createItemWithContent('Main Content', 'Main Content (优先渲染)', '', '#10b981')],
              { flexDirection: 'column' }
            ),
            createItemWithContent('Right Column', 'Right', '', '#f59e0b'),
          ],
          {
            flexDirection: 'row',
            gap: createSizeUnit(0),
          }
        ),
        createItemWithContent('Footer', 'Footer', '', '#ef4444'),
      ],
      {
        flexDirection: 'column',
        gap: createSizeUnit(16),
      }
    ),
  },
};

export const dashboard: LayoutTemplate = {
  id: 'dashboard',
  name: 'Dashboard 布局',
  description: '典型的管理后台布局，侧边导航 + 顶部栏 + 主内容区',
  category: 'dashboard',
  layout: {
    name: 'Dashboard 布局',
    viewport: { width: 1400, height: 900, name: 'Desktop' },
    rootContainer: createContainer(
      'Root',
      'flex',
      [
        createContainer(
          'Sidebar',
          'flex',
          [
            createItemWithContent('Logo', 'LOGO', '', '#6366f1'),
            createItemWithContent('Nav Item 1', '仪表盘', '', '#334155'),
            createItemWithContent('Nav Item 2', '用户管理', '', '#334155'),
            createItemWithContent('Nav Item 3', '订单管理', '', '#334155'),
            createItemWithContent('Nav Item 4', '数据分析', '', '#334155'),
            createItemWithContent('Nav Item 5', '系统设置', '', '#334155'),
          ],
          {
            flexDirection: 'column',
            justifyContent: 'flex-start',
            gap: createSizeUnit(4),
          }
        ),
        createContainer(
          'Main Area',
          'flex',
          [
            createItemWithContent('Top Bar', 'Top Bar', '', '#475569'),
            createContainer(
              'Content',
              'grid',
              [
                createItemWithContent('Stat Card 1', '总用户\n12,345', '', '#0ea5e9'),
                createItemWithContent('Stat Card 2', '今日订单\n256', '', '#10b981'),
                createItemWithContent('Stat Card 3', '销售额\n¥89,420', '', '#f59e0b'),
                createItemWithContent('Stat Card 4', '转化率\n3.24%', '', '#ef4444'),
                createItemWithContent('Chart Area', '图表区域', '', '#334155'),
                createItemWithContent('Recent Orders', '最近订单', '', '#334155'),
              ],
              undefined,
              {
                gridTemplateColumns: 'repeat(4, 1fr)',
                gridTemplateRows: 'auto 1fr',
                gap: createSizeUnit(16),
                rowGap: createSizeUnit(16),
                columnGap: createSizeUnit(16),
                gridTemplateAreas: [
                  ['card1', 'card2', 'card3', 'card4'],
                  ['chart', 'chart', 'orders', 'orders'],
                ],
              }
            ),
          ],
          {
            flexDirection: 'column',
            gap: createSizeUnit(16),
          }
        ),
      ],
      {
        flexDirection: 'row',
        gap: createSizeUnit(0),
      }
    ),
  },
};

export const cardGrid: LayoutTemplate = {
  id: 'card-grid',
  name: '卡片网格布局',
  description: '响应式卡片网格，适用于产品列表、作品集等场景',
  category: 'card',
  layout: {
    name: '卡片网格布局',
    viewport: { width: 1200, height: 800, name: 'Desktop' },
    rootContainer: createContainer(
      'Root',
      'flex',
      [
        createItemWithContent('Page Title', '精选作品集', '', '#0ea5e9'),
        createContainer(
          'Card Grid',
          'grid',
          [
            createItemWithContent('Card 1', '项目一\nWeb 应用设计', '', '#6366f1'),
            createItemWithContent('Card 2', '项目二\n移动端开发', '', '#8b5cf6'),
            createItemWithContent('Card 3', '项目三\n品牌设计', '', '#ec4899'),
            createItemWithContent('Card 4', '项目四\n3D 建模', '', '#f97316'),
            createItemWithContent('Card 5', '项目五\n数据可视化', '', '#14b8a6'),
            createItemWithContent('Card 6', '项目六\n全栈开发', '', '#eab308'),
          ],
          undefined,
          {
            gridTemplateColumns: 'repeat(3, 1fr)',
            gridTemplateRows: 'auto',
            gap: createSizeUnit(24),
            rowGap: createSizeUnit(24),
            columnGap: createSizeUnit(24),
          }
        ),
      ],
      {
        flexDirection: 'column',
        gap: createSizeUnit(24),
      }
    ),
  },
};

export const flexNavigation: LayoutTemplate = {
  id: 'flex-navigation',
  name: 'Flex 导航栏',
  description: '经典的 Flex 导航栏布局，Logo + 导航链接 + 操作按钮',
  category: 'navigation',
  layout: {
    name: 'Flex 导航栏',
    viewport: { width: 1200, height: 600, name: 'Desktop' },
    rootContainer: createContainer(
      'Root',
      'flex',
      [
        createContainer(
          'Navbar',
          'flex',
          [
            createItemWithContent('Logo', 'LOGO', '', '#6366f1'),
            createContainer(
              'Nav Links',
              'flex',
              [
                createItemWithContent('Link 1', '首页', '', '#334155'),
                createItemWithContent('Link 2', '产品', '', '#334155'),
                createItemWithContent('Link 3', '解决方案', '', '#334155'),
                createItemWithContent('Link 4', '关于我们', '', '#334155'),
              ],
              {
                flexDirection: 'row',
                justifyContent: 'center',
                gap: createSizeUnit(8),
              }
            ),
            createContainer(
              'Actions',
              'flex',
              [
                createItemWithContent('Search', '🔍', '', '#334155'),
                createItemWithContent('Login', '登录', '', '#0ea5e9'),
                createItemWithContent('Signup', '注册', '', '#10b981'),
              ],
              {
                flexDirection: 'row',
                justifyContent: 'flex-end',
                gap: createSizeUnit(8),
              }
            ),
          ],
          {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: createSizeUnit(16),
          }
        ),
        createItemWithContent('Hero', '欢迎来到我们的网站\n打造卓越的数字体验', '', '#1e293b'),
      ],
      {
        flexDirection: 'column',
        gap: createSizeUnit(0),
      }
    ),
  },
};

export const templates: LayoutTemplate[] = [
  holyGrail,
  doubleWing,
  dashboard,
  cardGrid,
  flexNavigation,
];
