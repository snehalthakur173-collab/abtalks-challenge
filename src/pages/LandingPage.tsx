import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { ArrowRight } from 'lucide-react';

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-24 py-12 md:py-20 animate-in fade-in duration-500">
      
      {/* HERO SECTION */}
      <section className="flex flex-col md:flex-row items-center gap-12 md:gap-8">
        <div className="flex-1 flex flex-col items-start gap-6">
          <Badge variant="violet" className="px-3 py-1 text-sm rounded-full">
            60 DAYS • BUILD IN PUBLIC
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-[1.1]">
            Build something every day for 60 days.
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-lg">
            Turn consistency into proof. Ship projects, build your GitHub, grow your network, and become visible to recruiters.
          </p>
          <div className="flex flex-col sm:flex-row w-full sm:w-auto gap-4 mt-4">
            <Button size="lg" onClick={() => navigate('/dashboard')} className="w-full sm:w-auto group">
              Start the 60-Day Challenge
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="ghost" size="lg" className="w-full sm:w-auto">
              See how it works
            </Button>
          </div>
        </div>
        
        {/* Dashboard Preview (Visual) */}
        <div className="flex-1 w-full max-w-md relative">
          <div className="absolute inset-0 bg-violet-600/20 blur-3xl rounded-full" />
          <Card glass className="relative p-6 border-slate-700/50 shadow-2xl shadow-violet-900/20 rotate-1 hover:rotate-0 transition-transform duration-500">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-slate-800" />
                <div className="h-4 w-24 bg-slate-800 rounded" />
              </div>
              <div className="flex items-center gap-1 text-amber-500 font-medium text-sm">
                <span className="text-lg">🔥</span> 11 Days
              </div>
            </div>
            <div className="space-y-3 mb-6">
              <div className="h-6 w-3/4 bg-slate-800 rounded" />
              <div className="h-4 w-full bg-slate-800/50 rounded" />
              <div className="h-4 w-5/6 bg-slate-800/50 rounded" />
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-violet-500 w-[20%]" />
            </div>
          </Card>
        </div>
      </section>

      {/* TRUST / SOCIAL PROOF */}
      <section className="flex flex-col items-center text-center gap-8 border-y border-slate-800/50 py-12">
        <h2 className="text-sm font-semibold tracking-widest text-slate-500 uppercase">
          Built for ambitious college developers
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 w-full max-w-4xl">
          <div className="flex flex-col items-center gap-2">
            <div className="text-3xl md:text-4xl font-bold text-white">60</div>
            <div className="text-sm text-slate-400">Days</div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="text-3xl md:text-4xl font-bold text-white">Daily</div>
            <div className="text-sm text-slate-400">Builds</div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="text-3xl md:text-4xl font-bold text-white">GH</div>
            <div className="text-sm text-slate-400">GitHub Proof</div>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="text-3xl md:text-4xl font-bold text-white">IN</div>
            <div className="text-sm text-slate-400">LinkedIn Visibility</div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="flex flex-col gap-12">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How it works</h2>
          <p className="text-slate-400">A proven system to build your portfolio and habits.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center font-bold text-xl">01</div>
            <h3 className="text-xl font-bold text-white">BUILD</h3>
            <p className="text-slate-400">Build something every day. Follow our curriculum or build your own side projects.</p>
          </Card>
          <Card className="p-6 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold text-xl">02</div>
            <h3 className="text-xl font-bold text-white">PROVE</h3>
            <p className="text-slate-400">Submit your GitHub commit and LinkedIn post to verify your daily progress.</p>
          </Card>
          <Card className="p-6 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 text-green-400 flex items-center justify-center font-bold text-xl">03</div>
            <h3 className="text-xl font-bold text-white">GROW</h3>
            <p className="text-slate-400">Build consistency, visibility, and a public portfolio that recruiters can't ignore.</p>
          </Card>
        </div>
      </section>

      {/* CHALLENGE PREVIEW */}
      <section className="flex flex-col gap-8 bg-slate-900/50 p-8 rounded-3xl border border-slate-800">
        <h2 className="text-2xl font-bold text-white mb-4">The Journey Ahead</h2>
        <div className="flex flex-col gap-6 relative">
          <div className="absolute left-[15px] top-[24px] bottom-[24px] w-0.5 bg-slate-800" />
          
          <div className="flex gap-6 relative z-10">
            <div className="w-8 h-8 rounded-full bg-slate-800 border-4 border-slate-950 flex items-center justify-center text-xs font-bold text-slate-400 mt-1 shrink-0">1</div>
            <div>
              <div className="text-xs font-bold text-violet-400 mb-1">DAY 01</div>
              <h4 className="font-bold text-white text-lg">Build your first project</h4>
              <p className="text-slate-400 text-sm mt-1">Set up your environment and ship something simple.</p>
            </div>
          </div>
          
          <div className="flex gap-6 relative z-10">
            <div className="w-8 h-8 rounded-full bg-violet-600 border-4 border-slate-950 flex items-center justify-center text-xs font-bold text-white mt-1 shrink-0">12</div>
            <div>
              <div className="text-xs font-bold text-violet-400 mb-1">DAY 12</div>
              <h4 className="font-bold text-white text-lg">Build a responsive developer portfolio</h4>
              <p className="text-slate-400 text-sm mt-1">Create a personal site to showcase your upcoming projects.</p>
            </div>
          </div>

          <div className="flex gap-6 relative z-10">
            <div className="w-8 h-8 rounded-full bg-slate-800 border-4 border-slate-950 flex items-center justify-center text-xs font-bold text-slate-400 mt-1 shrink-0">30</div>
            <div>
              <div className="text-xs font-bold text-violet-400 mb-1">DAY 30</div>
              <h4 className="font-bold text-white text-lg">Ship an AI-powered project</h4>
              <p className="text-slate-400 text-sm mt-1">Integrate an LLM API to create a smart tool.</p>
            </div>
          </div>

          <div className="flex gap-6 relative z-10">
            <div className="w-8 h-8 rounded-full bg-slate-800 border-4 border-slate-950 flex items-center justify-center text-xs font-bold text-slate-400 mt-1 shrink-0">60</div>
            <div>
              <div className="text-xs font-bold text-violet-400 mb-1">DAY 60</div>
              <h4 className="font-bold text-white text-lg">Final project showcase</h4>
              <p className="text-slate-400 text-sm mt-1">Present your capstone project and complete the challenge.</p>
            </div>
          </div>
        </div>
      </section>

      {/* MOTIVATIONAL CTA */}
      <section className="flex flex-col items-center text-center gap-6 py-12 md:py-20">
        <h2 className="text-4xl md:text-5xl font-bold text-white">Your GitHub should tell a story.</h2>
        <p className="text-lg text-slate-400 max-w-2xl">
          Not another certificate. Not another unfinished tutorial. 60 days of proof that you can build.
        </p>
        <Button size="lg" onClick={() => navigate('/dashboard')} className="mt-4 px-12 text-lg">
          Start Building
        </Button>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 pt-8 pb-12 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-slate-800 flex items-center justify-center text-slate-300 text-[10px] font-bold">
            AB
          </div>
          <span className="font-medium text-slate-300">ABTalks</span>
          <span>&copy; 60-Day Coding Challenge</span>
        </div>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Challenge</a>
          <a href="#" className="hover:text-white transition-colors">About</a>
          <a href="#" className="hover:text-white transition-colors">Community</a>
          <a href="#" className="hover:text-white transition-colors">GitHub</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}
