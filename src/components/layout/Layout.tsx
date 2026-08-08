
import { Outlet } from 'react-router-dom';
import { Navigation } from './Navigation';
import { ChallengeProvider } from '../../context/ChallengeContext';

export function Layout() {
  return (
    <ChallengeProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
        <Navigation />
        {/* pb-24 ensures content isn't hidden behind mobile bottom nav */}
        <main className="flex-1 pb-24 md:pb-8 w-full max-w-7xl mx-auto px-4 md:px-6">
          <Outlet />
        </main>
      </div>
    </ChallengeProvider>
  );
}
