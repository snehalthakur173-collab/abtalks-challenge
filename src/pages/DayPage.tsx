import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useChallenge } from '../context/ChallengeContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ArrowLeft, CheckCircle2, Lightbulb, ChevronDown, ChevronUp, PartyPopper } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export function DayPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { challenge, student, completeDay, updateRequirement } = useChallenge();
  
  const dayNum = parseInt(id || '12', 10);
  const task = challenge.tasks.find((t) => t.day === dayNum);
  
  const [tipsOpen, setTipsOpen] = useState(false);
  const [githubUrl, setGithubUrl] = useState(task?.githubUrl || '');
  const [linkedinUrl, setLinkedinUrl] = useState(task?.linkedinUrl || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(task?.isCompleted || false);
  const [errors, setErrors] = useState<{github?: string, linkedin?: string}>({});

  if (!task) {
    return <div className="p-8 text-center text-white">Task not found</div>;
  }

  const allReqsMet = task.requirements.every(r => r.completed);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    const newErrors: {github?: string, linkedin?: string} = {};
    if (!githubUrl.includes('github.com')) {
      newErrors.github = "That doesn't look like a GitHub URL. Check the link and try again.";
    }
    if (!linkedinUrl.includes('linkedin.com')) {
      newErrors.linkedin = "That doesn't look like a LinkedIn URL. Check the link and try again.";
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setErrors({});
    setIsSubmitting(true);
    
    setTimeout(() => {
      completeDay(dayNum, githubUrl, linkedinUrl);
      setIsSubmitting(false);
      setShowSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1000);
  };

  const handleToggle = (reqId: string, current: boolean) => {
    updateRequirement(task.day, reqId, !current);
  };

  return (
    <div className="flex flex-col gap-6 py-6 md:py-8 animate-in fade-in duration-300">
      
      {/* DAY HEADER */}
      <div className="flex flex-col gap-4">
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-sm text-slate-400 hover:text-white w-fit transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>
        
        <AnimatePresence>
          {showSuccess && (
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.9, rotateX: 20 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotateX: -20 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-4 rounded-xl flex items-center justify-between"
              style={{ perspective: 1000 }}
            >
              <div className="flex items-center gap-3">
                <PartyPopper className="w-6 h-6" />
                <div>
                  <h3 className="font-bold text-white">Day {task.day} Completed!</h3>
                  <p className="text-sm">Your work has been recorded. Current streak: {student.streak} days.</p>
                </div>
              </div>
              <div className="hidden sm:block">
                <Button size="sm" variant="ghost" className="text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10" onClick={() => navigate('/dashboard')}>
                  Come back tomorrow
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-wrap items-center gap-3 mb-2">
          <Badge variant="emerald" className="text-sm px-3 py-1 bg-emerald-500/10 text-emerald-400 border-emerald-500/20">DAY {task.day} OF {challenge.totalDays}</Badge>
          <Badge variant={showSuccess ? "success" : "default"} className="text-sm px-3 py-1">
            {showSuccess ? 'COMPLETED' : 'IN PROGRESS'}
          </Badge>
          <div className="text-sm text-slate-400 ml-auto flex gap-4">
            <span>⏱️ {task.estimatedTime}</span>
            <span className="capitalize">📊 {task.difficulty}</span>
          </div>
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">
          {task.title}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-4">
        
        {/* LEFT / MAIN CONTENT */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          
          <section>
            <p className="text-lg text-slate-300 leading-relaxed">
              {task.description}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-white mb-4">Learning Objectives</h2>
            <Card className="p-6 border-slate-800 bg-slate-900/50">
              <p className="text-sm text-slate-400 mb-4">By the end of today, you should be able to:</p>
              <ul className="space-y-3">
                {task.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-3 text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">Requirements</h2>
              <div className="text-sm font-medium text-slate-400">
                {task.requirements.filter(r => r.completed).length} of {task.requirements.length}
              </div>
            </div>
            <Card className="p-2 border-slate-800" style={{ perspective: 1200 }}>
              <div className="flex flex-col">
                <AnimatePresence>
                  {task.requirements.map((req) => (
                    <motion.label 
                      layout
                      key={req.id} 
                      initial={{ opacity: 0, rotateX: -30 }}
                      animate={{ opacity: 1, rotateX: 0 }}
                      whileHover={{ scale: 1.01, z: 10, backgroundColor: "rgba(30, 41, 59, 0.5)" }}
                      whileTap={{ scale: 0.98, rotateX: 10 }}
                      className={cn(
                        "flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-colors relative z-10",
                        req.completed && "opacity-60 bg-slate-900/50"
                      )}
                    >
                      <div className="relative flex items-center justify-center">
                        <input 
                          type="checkbox" 
                          className="peer sr-only"
                          checked={req.completed}
                          disabled={showSuccess}
                          onChange={() => handleToggle(req.id, req.completed)}
                        />
                        <motion.div 
                          animate={{ 
                            backgroundColor: req.completed ? "#00674F" : "#0f172a",
                            borderColor: req.completed ? "#00674F" : "#475569",
                            rotateY: req.completed ? 180 : 0
                          }}
                          transition={{ type: "spring", stiffness: 300, damping: 20 }}
                          className="w-6 h-6 rounded-md border-2 flex items-center justify-center shadow-inner"
                        >
                          {req.completed && (
                            <motion.div
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1, rotateY: 180 }}
                              transition={{ type: "spring", bounce: 0.5, delay: 0.1 }}
                            >
                              <CheckCircle2 className="w-4 h-4 text-white" />
                            </motion.div>
                          )}
                        </motion.div>
                        
                        {/* Confetti effect when completed */}
                        {req.completed && (
                          <motion.div 
                            className="absolute inset-0 pointer-events-none"
                            initial={{ opacity: 1, scale: 0 }}
                            animate={{ opacity: 0, scale: 2 }}
                            transition={{ duration: 0.5 }}
                          >
                            <div className="w-full h-full border border-emerald-500 rounded-full" />
                          </motion.div>
                        )}
                      </div>
                      <motion.span 
                        animate={{ 
                          color: req.completed ? "#64748b" : "#cbd5e1",
                          textDecorationLine: req.completed ? "line-through" : "none"
                        }}
                        className="transition-all font-medium"
                      >
                        {req.label}
                      </motion.span>
                    </motion.label>
                  ))}
                </AnimatePresence>
              </div>
            </Card>
          </section>

          <section>
            <button 
              onClick={() => setTipsOpen(!tipsOpen)}
              className="w-full flex items-center justify-between p-4 rounded-xl bg-slate-800/40 backdrop-blur-md border border-white/10 hover:bg-slate-700/50 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-amber-500/10 text-amber-400 flex items-center justify-center">
                  <Lightbulb className="w-4 h-4" />
                </div>
                <span className="font-semibold text-white">Need a hint?</span>
              </div>
              {tipsOpen ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
            </button>
            
            <AnimatePresence>
              {tipsOpen && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 mt-2 rounded-xl bg-slate-900/40 backdrop-blur-md border border-white/10 text-slate-300 text-sm leading-relaxed">
                    {task.tips}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>

        {/* RIGHT / SIDE PANEL */}
        <div className="flex flex-col gap-6">
          <Card className="p-6 sticky top-24 border-emerald-900/30">
            <h2 className="text-xl font-bold text-white mb-6">Show your proof</h2>
            
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <span className="font-bold">GH</span> GitHub Repository / Commit URL
                </label>
                <input 
                  type="url"
                  placeholder="https://github.com/username/project"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  disabled={showSuccess}
                  required
                  className={cn(
                    "w-full bg-slate-950/40 backdrop-blur-sm border rounded-lg px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-shadow",
                    errors.github ? "border-amber-500" : "border-slate-800 focus:border-emerald-500"
                  )}
                />
                {errors.github && <p className="text-xs text-amber-500">{errors.github}</p>}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <span className="font-bold text-[#0A66C2]">IN</span> LinkedIn Post URL
                </label>
                <input 
                  type="url"
                  placeholder="https://linkedin.com/posts/..."
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  disabled={showSuccess}
                  required
                  className={cn(
                    "w-full bg-slate-950/40 backdrop-blur-sm border rounded-lg px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-shadow",
                    errors.linkedin ? "border-amber-500" : "border-slate-800 focus:border-emerald-500"
                  )}
                />
                {errors.linkedin && <p className="text-xs text-amber-500">{errors.linkedin}</p>}
              </div>

              <div className="pt-2">
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full" 
                  disabled={!allReqsMet || showSuccess}
                  isLoading={isSubmitting}
                >
                  {showSuccess ? 'Proof Submitted ✓' : 'Submit Proof'}
                </Button>
                {!allReqsMet && !showSuccess && (
                  <p className="text-xs text-center text-slate-500 mt-3">
                    Complete all requirements first.
                  </p>
                )}
              </div>
            </form>
          </Card>
        </div>

      </div>
    </div>
  );
}
