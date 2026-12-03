export const site = {
  name: '段续延',
  englishName: 'Duan Xuyan',
  title: '段续延 · Duan Xuyan',
  description: '段续延的个人网站，记录技术笔记、职业成长和生活思考。',
  domain: 'duanxuyan.com',
  version: 'V0.1',
} as const;

export const navigation = [
  { href: '/', label: '首页' },
  { href: '/about/', label: '关于我' },
  { href: '/notes/', label: '技术笔记' },
  { href: '/projects/', label: '个人项目' },
  { href: '/essays/', label: '生活随笔' },
  { href: '/timeline/', label: '时间轴' },
] as const;

export const noteCategories = ['sql', 'python', 'linux', 'industrial-software'] as const;
export type NoteCategory = (typeof noteCategories)[number];

export const noteCategoryLabels: Record<NoteCategory, string> = {
  sql: 'SQL',
  python: 'Python',
  linux: 'Linux',
  'industrial-software': '工业软件',
};

