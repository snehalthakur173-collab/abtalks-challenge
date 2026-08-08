import { useNavigate } from 'react-router-dom';
import { useChallenge } from '../context/ChallengeContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Standing3D } from '../components/3d/Standing3D';
import { Trophy, Clock, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export function DashboardPage() {
  const { student, challenge } = useChallenge();
  const navigate = useNavigate();

  const todayTask = challenge.tasks.find((t) => t.day === student.currentDay);
  
  // Calculate momentum state
  const isFirstDay = student.currentDay === 1 && student.streak === 0;
  // Small 7-day streak visual
  const last7Days = Array.from({ length: 7 }, (_, i) => i < 6); // Mock: 6 checked, 1 empty

  return (
    <div className="flex flex-col gap-6 py-6 md:py-10 animate-in fade-in duration-300">
      
      {/* DASHBOARD HERO */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-2">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-1">
            Good evening, {student.name} 👋
          </h1>
          <p className="text-slate-400">
            {isFirstDay ? 'Today is Day 1. Start your journey.' : `Ready to build Day ${student.currentDay}?`}
          </p>
        </div>
        
        {/* Momentum / Streak Card */}
        <Card glass className="p-4 flex items-center gap-4 w-full md:w-auto">
          <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center text-2xl">
            🔥
          </div>
          <div className="flex-1 md:pr-8">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-white text-lg">{student.streak} DAY STREAK</h3>
              <Badge variant="emerald" className="text-[10px] py-0">{student.momentum}</Badge>
            </div>
            <p className="text-sm text-slate-400">One more day keeps the streak alive.</p>
          </div>
          <div className="hidden md:flex gap-1.5 ml-4">
            {last7Days.map((completed, i) => (
              <div 
                key={i} 
                className={`w-3 h-3 rounded-sm ${completed ? 'bg-amber-500' : 'bg-slate-800'}`} 
              />
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT / MAIN COLUMN */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* TODAY'S TASK CARD */}
          {todayTask && (
            <Card className="p-6 relative overflow-hidden border-emerald-500/30 shadow-lg shadow-emerald-900/10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-600/10 blur-3xl rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="emerald" className="px-3 py-1 text-sm font-bold">
                    DAY {todayTask.day}
                  </Badge>
                  <div className="flex items-center gap-3 text-sm text-slate-400">
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {todayTask.estimatedTime}</span>
                    <span className="capitalize">{todayTask.difficulty}</span>
                  </div>
                </div>
                
                <h2 className="text-2xl font-bold text-white mb-2">{todayTask.title}</h2>
                <p className="text-slate-400 mb-8 max-w-lg">{todayTask.description}</p>
                
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <Button 
                    size="lg" 
                    className="w-full sm:w-auto"
                    onClick={() => navigate(`/day/${todayTask.day}`)}
                  >
                    {todayTask.isCompleted ? 'Review Task' : `Continue Day ${todayTask.day}`}
                  </Button>
                  
                  {/* Next Best Action Helper */}
                  <div className="text-sm text-slate-400 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    {todayTask.isCompleted ? "You're done for today 🎉" : "Start today's build"}
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* CHALLENGE PROGRESS */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-white text-lg">Challenge Progress</h3>
              <div className="text-sm font-medium text-emerald-400">
                {student.completion}% COMPLETE
              </div>
            </div>
            
            <ProgressBar progress={student.completion} heightClass="h-3" className="mb-8" />
            
            <div className="flex justify-between items-center relative">
              <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-slate-800 -z-10" />
              {[10, 20, 30, 40, 50, 60].map((milestone) => (
                <div key={milestone} className="flex flex-col items-center gap-2 bg-slate-900 px-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 text-xs font-bold transition-colors
                    ${student.completedDays >= milestone 
                      ? 'bg-emerald-600 border-emerald-600 text-white' 
                      : 'bg-slate-900 border-slate-700 text-slate-500'}`}
                  >
                    {student.completedDays >= milestone ? <CheckCircle2 className="w-5 h-5" /> : milestone}
                  </div>
                  <span className="text-[10px] font-medium text-slate-500 uppercase">Day {milestone}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* RIGHT / SIDEBAR COLUMN */}
        <div className="flex flex-col gap-6">
          
          {/* ACHIEVEMENTS */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-white flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" />
                Achievements
              </h3>
              <button className="text-xs text-emerald-400 hover:text-emerald-300 font-medium">View all</button>
            </div>
            
            <div className="space-y-4">
              {student.achievements.slice(0, 4).map((achievement, index) => {
                const isLocked = !achievement.unlockedAt;
                return (
                  <motion.div 
                    key={achievement.id} 
                    initial={{ y: 0 }}
                    animate={{ y: isLocked ? 0 : [0, -5, 0] }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity, 
                      ease: "easeInOut",
                      delay: index * 0.2
                    }}
                    className={`flex items-center gap-4 p-3 rounded-xl border transition-colors ${isLocked ? 'border-transparent bg-slate-800/30 opacity-60' : 'border-slate-800 bg-slate-800/50 hover:bg-slate-700/50'}`}
                  >
                    <div className={`w-10 h-10 flex items-center justify-center rounded-lg text-xl ${isLocked ? 'bg-slate-800 grayscale' : 'bg-slate-700'}`}>
                      {achievement.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm text-white truncate">{achievement.title}</div>
                      <div className="text-xs text-slate-400 truncate">{achievement.description}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Card>

          {/* STANDING */}
          <Card className="p-6 border-cyan-900/30">
            <h3 className="font-bold text-white mb-2">Your Standing</h3>
            <div className="text-3xl font-bold text-cyan-400 mb-2">
              Top {student.standing}%
            </div>
            <p className="text-sm text-slate-400">
              You're ahead of {100 - student.standing}% of active builders. Keep up the great work!
            </p>
            <Standing3D standing={student.standing} />
          </Card>
          
        </div>
      </div>
    </div>
  );
}
