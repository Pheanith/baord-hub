export const DEFAULT_COLUMNS = [
  { title: 'Backlog', color: 'nude' },
  { title: 'To Do', color: 'sky' },
  { title: 'In Progress', color: 'blush' },
  { title: 'Done', color: 'sage' },
]

export const BOARD_TEMPLATES = [
  {
    id: 'software',
    name: 'Software Development',
    description: 'Backlog, To Do, In Progress, In Review, and Done.',
    columns: [
      { title: 'Backlog', color: 'nude' },
      { title: 'To Do', color: 'sky' },
      { title: 'In Progress', color: 'blush' },
      { title: 'In Review', color: 'lavender' },
      { title: 'Done', color: 'sage' },
    ],
  },
  {
    id: 'personal',
    name: 'Personal Projects',
    description: 'Ideas, Next Up, Working On, and Completed.',
    columns: [
      { title: 'Ideas', color: 'butter' },
      { title: 'Next Up', color: 'sky' },
      { title: 'Working On', color: 'blush' },
      { title: 'Completed', color: 'sage' },
    ],
  },
  {
    id: 'general',
    name: 'General Project',
    description: 'Classic Backlog, To Do, In Progress, and Done.',
    columns: DEFAULT_COLUMNS,
  },
]
