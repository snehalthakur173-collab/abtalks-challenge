import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Student, Challenge } from '../types';
import { mockStudent, mockChallenge } from '../data/mockData';

interface ChallengeContextType {
  student: Student;
  challenge: Challenge;
  completeDay: (day: number, githubUrl: string, linkedinUrl: string) => void;
  updateRequirement: (day: number, reqId: string, completed: boolean) => void;
}

const ChallengeContext = createContext<ChallengeContextType | undefined>(undefined);

export function ChallengeProvider({ children }: { children: ReactNode }) {
  const [student, setStudent] = useState<Student>(mockStudent);
  const [challenge, setChallenge] = useState<Challenge>(mockChallenge);

  const completeDay = (day: number, githubUrl: string, linkedinUrl: string) => {
    setChallenge((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) =>
        task.day === day
          ? { ...task, isCompleted: true, githubUrl, linkedinUrl }
          : task
      ),
    }));

    setStudent((prev) => {
      const newCompletedDays = prev.completedDays + 1;
      return {
        ...prev,
        streak: prev.streak + 1,
        completedDays: newCompletedDays,
        completion: Math.round((newCompletedDays / challenge.totalDays) * 100),
      };
    });
  };

  const updateRequirement = (day: number, reqId: string, completed: boolean) => {
    setChallenge((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) => {
        if (task.day === day) {
          return {
            ...task,
            requirements: task.requirements.map((req) =>
              req.id === reqId ? { ...req, completed } : req
            ),
          };
        }
        return task;
      }),
    }));
  };

  return (
    <ChallengeContext.Provider value={{ student, challenge, completeDay, updateRequirement }}>
      {children}
    </ChallengeContext.Provider>
  );
}

export function useChallenge() {
  const context = useContext(ChallengeContext);
  if (context === undefined) {
    throw new Error('useChallenge must be used within a ChallengeProvider');
  }
  return context;
}
