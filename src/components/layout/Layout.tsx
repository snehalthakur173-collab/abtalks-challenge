import { Outlet, useLocation } from 'react-router-dom';
import { Navigation } from './Navigation';
import { ChallengeProvider } from '../../context/ChallengeContext';
import { AnimatePresence, motion } from 'framer-motion';

export function Layout() {
  const location = useLocation();

  return (
    <ChallengeProvider>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans overflow-x-hidden relative">
        {/* Animated Vague Emerald Splashes */}
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="fixed top-0 left-[-10%] w-[50vw] max-w-[500px] h-[50vw] max-h-[500px] bg-emerald-600/10 blur-[100px] rounded-full pointer-events-none mix-blend-screen" 
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="fixed bottom-0 right-[-10%] w-[60vw] max-w-[600px] h-[60vw] max-h-[600px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none mix-blend-screen" 
        />
        <motion.div 
          animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="fixed top-[40%] right-[10%] w-[30vw] max-w-[300px] h-[30vw] max-h-[300px] bg-emerald-400/5 blur-[80px] rounded-full pointer-events-none mix-blend-screen" 
        />
        
        <Navigation />
        {/* pb-24 ensures content isn't hidden behind mobile bottom nav */}
        <main className="flex-1 pb-24 md:pb-8 w-full max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20, rotateX: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, rotateX: -10, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "top center", perspective: 1000 }}
              className="h-full w-full"
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </ChallengeProvider>
  );
}
