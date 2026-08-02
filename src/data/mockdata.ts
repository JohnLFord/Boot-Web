import type { Task } from '../types';


export const Posts: Task[] = [
  {
    id: '1',
    title: 'First Task',
    description: 'Just wanted to send some love to the world!',
    status: 'todo',
    dueDate: '2026-08-15',
    createdAt: '2024-06-01T12:00:00Z',
    updatedAt: '2024-06-01T12:00:00Z'
  },
  {
    id: '2',
    title: 'Summer Update',
    description: 'Working on my app.',
    status: 'in-progress',
    dueDate: '2026-08-20',
    createdAt: '2024-06-02T09:00:00Z',
    updatedAt: '2024-06-02T09:00:00Z'
  },
  {
    id: '3',
    title: 'Weekend Thoughts',
    description: 'Eat sleep code repeat.',
    status: 'done',
    dueDate: '2026-08-10',
    createdAt: '2024-06-03T15:30:00Z',
    updatedAt: '2024-06-03T15:30:00Z'
  }
];