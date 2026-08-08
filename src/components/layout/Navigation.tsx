
import { NavLink, useLocation } from 'react-router-dom';
import { useChallenge } from '../../context/ChallengeContext';
import { Home, Target, TrendingUp, User, Flame } from 'lucide-react';
import { cn } from '../../lib/utils';

export function Navigation() {
  const { student } = useChallenge();
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Challenge', path: '/dashboard', icon: Target },
    { label: 'Progress', path: '#', icon: TrendingUp },
    { label: 'Profile', path: '#', icon: User },
  ];

  return (
    <>
      {/* Desktop Top Navigation */}
      <nav className="hidden md:flex sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-8">
            <NavLink to="/" className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              <div className="w-8 h-8 rounded bg-emerald-600 flex items-center justify-center text-white">
                AB
              </div>
              Talks
            </NavLink>
            <div className="flex gap-6">
              {navItems.slice(0, 2).map((item) => (
                <NavLink
                  key={item.label}
                  to={item.path}
                  className={({ isActive }) =>
                    cn(
                      'text-sm font-medium transition-colors hover:text-white',
                      isActive ? 'text-white' : 'text-slate-400'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-amber-500 font-medium bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              <Flame className="w-4 h-4" />
              {student.streak} Day Streak
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-sm font-medium text-white">{student.name}</div>
                <div className="text-xs text-slate-400">Builder</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center text-white font-bold">
                {student.name.charAt(0)}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Top Navigation */}
      <nav className="md:hidden sticky top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="flex h-14 items-center justify-between px-4">
          <NavLink to="/" className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-emerald-600 flex items-center justify-center text-white text-xs">
              AB
            </div>
            Talks
          </NavLink>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-amber-500 text-sm font-medium">
              <Flame className="w-4 h-4" />
              {student.streak}
            </div>
            <div className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-700 flex items-center justify-center text-white font-bold text-xs">
              {student.name.charAt(0)}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-slate-800 bg-slate-950/90 backdrop-blur-lg pb-safe">
        <div className="flex justify-around items-center h-16 px-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path === '/dashboard' && location.pathname.startsWith('/day/'));
            return (
              <NavLink
                key={item.label}
                to={item.path}
                className={cn(
                  'flex flex-col items-center justify-center w-full h-full gap-1 transition-colors',
                  isActive ? 'text-emerald-400' : 'text-slate-500 hover:text-slate-300'
                )}
              >
                <item.icon className={cn('w-5 h-5', isActive && 'drop-shadow-[0_0_8px_rgba(139,92,246,0.5)]')} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </NavLink>
            )
          })}
        </div>
      </nav>
    </>
  );
}
