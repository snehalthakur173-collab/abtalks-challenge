import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useChallenge } from '../context/ChallengeContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { ArrowLeft, CheckCircle2, Lightbulb, ChevronDown, ChevronUp, PartyPopper } from 'lucide-react';
import { cn } from '../lib/utils';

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
    
    // Simulate network request
    setTimeout(() => {
      completeDay(dayNum, githubUrl, linkedinUrl);
      setIsSubmitting(false);
      setShowSuccess(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1000);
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
        
        {showSuccess && (
          <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-4 rounded-xl flex items-center justify-between animate-in slide-in-from-top-4">
            <div className="flex items-center gap-3">
              <PartyPopper className="w-6 h-6" />
              <div>
                <h3 className="font-bold text-white">Day {task.day} Completed!</h3>
                <p className="text-sm">Your work has been recorded. Current streak: {student.streak} days.</p>
              </div>
            </div>
            <div className="hidden sm:block">
              <Button size="sm" variant="ghost" className="text-green-400 hover:text-green-300 hover:bg-green-500/10" onClick={() => navigate('/dashboard')}>
                Come back tomorrow
              </Button>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 mb-2">
          <Badge variant="violet" className="text-sm px-3 py-1">DAY {task.day} OF {challenge.totalDays}</Badge>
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
                    <CheckCircle2 className="w-5 h-5 text-violet-500 shrink-0 mt-0.5" />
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
            <Card className="p-2 border-slate-800">
              <div className="flex flex-col">
                {task.requirements.map((req) => (
                  <label 
                    key={req.id} 
                    className={cn(
                      "flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-colors hover:bg-slate-800/50",
                      req.completed && "opacity-60"
                    )}
                  >
                    <div className="relative flex items-center justify-center">
                      <input 
                        type="checkbox" 
                        className="peer sr-only"
                        checked={req.completed}
                        disabled={showSuccess}
                        onChange={(e) => updateRequirement(task.day, req.id, e.target.checked)}
                      />
                      <div className="w-6 h-6 rounded-md border-2 border-slate-600 bg-slate-900 peer-checked:bg-violet-600 peer-checked:border-violet-600 transition-colors flex items-center justify-center">
                        {req.completed && <CheckCircle2 className="w-4 h-4 text-white absolute" />}
                      </div>
                    </div>
                    <span className={cn("text-slate-300 transition-all", req.completed && "line-through text-slate-500")}>
                      {req.label}
                    </span>
                  </label>
                ))}
              </div>
            </Card>
          </section>

          <section>
            <button 
              onClick={() => setTipsOpen(!tipsOpen)}
              className="w-full flex items-center justify-between p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:bg-slate-800 transition-colors text-left"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-amber-500/10 text-amber-400 flex items-center justify-center">
                  <Lightbulb className="w-4 h-4" />
                </div>
                <span className="font-semibold text-white">Need a hint?</span>
              </div>
              {tipsOpen ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
            </button>
            
            {tipsOpen && (
              <div className="p-6 mt-2 rounded-xl bg-slate-900 border border-slate-800 animate-in slide-in-from-top-2 text-slate-300 text-sm leading-relaxed">
                {task.tips}
              </div>
            )}
          </section>
        </div>

        {/* RIGHT / SIDE PANEL */}
        <div className="flex flex-col gap-6">
          <Card className="p-6 sticky top-24 border-violet-900/30">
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
                    "w-full bg-slate-950 border rounded-lg px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-shadow",
                    errors.github ? "border-amber-500" : "border-slate-800 focus:border-violet-500"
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
                    "w-full bg-slate-950 border rounded-lg px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-500 transition-shadow",
                    errors.linkedin ? "border-amber-500" : "border-slate-800 focus:border-violet-500"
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
