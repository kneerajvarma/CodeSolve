import {
  Code2,
  LayoutDashboard,
  Trophy,
  User,
  Swords,
} from 'lucide-react';

export interface NavItem {
  title: string;
  path: string;
  icon: any;
  badge?: string;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  {
    title: 'Problems',
    path: '/problems',
    icon: Code2,
    badge: '150+'
  },
  {
    title: 'Weekly Contests',
    path: '/contests',
    icon: Swords,
    badge: 'LIVE'
  },
  {
    title: 'Dashboard',
    path: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Leaderboard',
    path: '/leaderboard',
    icon: Trophy,
  },
  {
    title: 'Profile',
    path: '/profile',
    icon: User,
  }
];

export const PROBLEM_DIFFICULTIES = [
  { label: 'All Difficulties', value: 'ALL' },
  { label: 'Easy', value: 'EASY', color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' },
  { label: 'Medium', value: 'MEDIUM', color: 'text-amber-500 bg-amber-500/10 border-amber-500/20' },
  { label: 'Hard', value: 'HARD', color: 'text-rose-500 bg-rose-500/10 border-rose-500/20' }
];

export const PROBLEM_TOPICS = [
  'Arrays',
  'Strings',
  'Hash Table',
  'Dynamic Programming',
  'Trees',
  'Graphs',
  'Sorting',
  'Binary Search',
  'Two Pointers',
  'Stack & Queue'
];

export const PROGRAMMING_LANGUAGES = [
  { id: 'java', name: 'Java 17', monacoLang: 'java', extension: '.java' },
  { id: 'python', name: 'Python 3.10', monacoLang: 'python', extension: '.py' },
  { id: 'cpp', name: 'C++ 20', monacoLang: 'cpp', extension: '.cpp' },
  { id: 'javascript', name: 'JavaScript ES6', monacoLang: 'javascript', extension: '.js' }
];
