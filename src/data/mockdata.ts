import type { Post } from '../types';


export const Posts: Post[] = [
  {
    id: '1',
    title: 'First Post',
    platform: 'Twitter',
    content: 'Just wanted to send some love to the world!',
    createdAt: '2024-06-01T12:00:00Z'
  },
  {
    id: '2',
    title: 'Summer Update',
    content: 'Working on my app.',
    platform: 'LinkedIn',
    createdAt: '2024-06-02T09:00:00Z'
  },
  {
    id: '3',
    title: 'Weekend Thoughts',
    content: 'Eat sleep code repeat.',
    platform: 'Instagram',
    createdAt: '2024-06-03T15:30:00Z'
  }
];