import type { Challenge, Student } from '../types';

export const mockStudent: Student = {
  name: 'Snehal',
  currentDay: 12,
  streak: 11,
  completion: 20,
  completedDays: 12,
  standing: 18,
  momentum: 'Strong Momentum',
  achievements: [
    {
      id: 'first_7_days',
      title: 'First 7 Days',
      description: '7-day streak',
      icon: '🔥',
      unlockedAt: '2026-08-01',
    },
    {
      id: 'first_ship',
      title: 'First Ship',
      description: 'Submitted first project',
      icon: '🚀',
      unlockedAt: '2026-07-26',
    },
    {
      id: 'builder',
      title: 'Builder',
      description: '10 projects completed',
      icon: '💻',
      unlockedAt: '2026-08-05',
    },
    {
      id: 'public_learner',
      title: 'Public Learner',
      description: '10 LinkedIn posts',
      icon: '🌟',
      unlockedAt: '2026-08-06',
    },
    {
      id: 'halfway',
      title: 'Halfway There',
      description: '30 projects completed',
      icon: '🏆',
      unlockedAt: null,
    },
  ],
};

export const mockChallenge: Challenge = {
  totalDays: 60,
  currentDay: 12,
  tasks: Array.from({ length: 60 }, (_, i) => {
    const day = i + 1;
    if (day === 12) {
      return {
        day: 12,
        title: 'Build a Responsive Developer Portfolio',
        description: 'Create a personal developer portfolio that communicates who you are, what you build and what you\'ve learned.',
        estimatedTime: '90 min',
        difficulty: 'Intermediate',
        objectives: [
          'Create a responsive layout',
          'Build reusable UI sections',
          'Present projects clearly',
          'Deploy a frontend application'
        ],
        requirements: [
          { id: 'r1', label: 'Hero section', completed: false },
          { id: 'r2', label: 'About section', completed: false },
          { id: 'r3', label: 'Skills section', completed: false },
          { id: 'r4', label: 'Projects section', completed: false },
          { id: 'r5', label: 'Contact section', completed: false },
          { id: 'r6', label: 'Responsive mobile layout', completed: false },
          { id: 'r7', label: 'Deploy the project', completed: false },
        ],
        tips: 'Start mobile-first. Use CSS Grid or Flexbox for layout structure before styling details. Don\'t overcomplicate the design on your first pass.',
        isCompleted: false,
      };
    }
    return {
      day,
      title: `Day ${day} Project`,
      description: 'Keep building and shipping your daily challenge project.',
      estimatedTime: '60 min',
      difficulty: 'Beginner',
      objectives: ['Learn a new concept', 'Apply it in a project'],
      requirements: [
        { id: 'r1', label: 'Write code', completed: day < 12 },
        { id: 'r2', label: 'Push to GitHub', completed: day < 12 },
      ],
      tips: 'Consistency is key.',
      isCompleted: day < 12,
      githubUrl: day < 12 ? 'https://github.com/snehal/project' : undefined,
      linkedinUrl: day < 12 ? 'https://linkedin.com/posts/snehal' : undefined,
    };
  }),
};
