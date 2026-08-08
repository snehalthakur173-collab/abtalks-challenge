export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt: string | null;
}

export interface Student {
  name: string;
  currentDay: number;
  streak: number;
  completion: number; // percentage
  completedDays: number;
  standing: number; // percentile, e.g. 18 means top 18%
  momentum: 'Strong Momentum' | 'Building Momentum' | 'Getting Started';
  achievements: Achievement[];
}

export interface TaskRequirement {
  id: string;
  label: string;
  completed: boolean;
}

export interface ChallengeTask {
  day: number;
  title: string;
  description: string;
  estimatedTime: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  objectives: string[];
  requirements: TaskRequirement[];
  tips: string;
  isCompleted: boolean;
  githubUrl?: string;
  linkedinUrl?: string;
}

export interface Challenge {
  totalDays: number;
  currentDay: number;
  tasks: ChallengeTask[];
}
