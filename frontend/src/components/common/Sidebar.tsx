import { NavLink, Link } from 'react-router-dom';
import {
  Zap,
  Terminal,
  Trophy,
  Shield
} from 'lucide-react';
import { MAIN_NAV_ITEMS } from '../../constants/navigation';
import { useAuth } from '../../hooks/useAuth';
import { cn } from '../../utils/cn';

interface SidebarProps {
  isOpen: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onCloseMobile }) => {
  const { user } = useAuth();

  return (
    <aside
      className={cn(
        'fixed top-14 left-0 bottom-0 z-30 w-56 border-r bg-slate-50/90 backdrop-blur-md border-slate-200/80 text-slate-700 dark:bg-zinc-950 dark:border-zinc-800 dark:text-zinc-300 transition-all duration-200 ease-in-out flex flex-col justify-between overflow-y-auto',
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-56'
      )}
    >
      <div className="p-3 space-y-4">
        {/* Quick Performance Summary Card */}
        {user && (
          <div className="p-3 rounded-lg bg-white/80 border border-slate-200/80 shadow-xs dark:bg-zinc-900 dark:border-zinc-800 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-600 dark:text-zinc-400 font-medium flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 fill-amber-500/20" /> Weekly Goal
              </span>
              <span className="font-mono text-slate-800 dark:text-zinc-200 font-semibold">6/10 Solved</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-zinc-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-[60%]" />
            </div>
          </div>
        )}

        {/* Main Navigation Group */}
        <div>
          <p className="text-[10px] font-mono uppercase text-slate-400 dark:text-zinc-500 px-2.5 mb-1.5 font-semibold tracking-wider">
            Platform Navigation
          </p>
          <nav className="space-y-1">
            {MAIN_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onCloseMobile}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-all',
                      isActive
                        ? 'bg-white text-indigo-600 font-bold border border-slate-200/80 shadow-xs dark:bg-zinc-800 dark:text-zinc-100 dark:border-transparent'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-900'
                    )
                  }
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-slate-500 dark:text-zinc-400" />
                    <span>{item.title}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-100 dark:bg-zinc-800/80 text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-zinc-700/50">
                      {item.badge}
                    </span>
                  )}
                </NavLink>
              );
            })}

            {/* Admin Control Link */}
            {user?.role === 'ADMIN' && (
              <NavLink
                to="/admin"
                onClick={onCloseMobile}
                className={({ isActive }) =>
                  cn(
                    'flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-all mt-1',
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-200 shadow-xs dark:bg-indigo-600/20 dark:text-indigo-300 dark:border-indigo-500/30'
                      : 'text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 hover:bg-indigo-50/60 dark:hover:bg-indigo-500/10'
                  )
                }
              >
                <div className="flex items-center gap-2.5">
                  <Shield className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                  <span>Admin Panel</span>
                </div>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-indigo-50 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30">
                  PRO
                </span>
              </NavLink>
            )}
          </nav>
        </div>

      </div>

      {/* Footer Info inside Sidebar */}
      <div className="p-3 border-t border-slate-200/80 dark:border-zinc-800 text-[11px] font-mono text-slate-400 dark:text-zinc-500 flex items-center justify-between">
        <span>CodeSolve v1.0</span>
        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Judge Ready
        </span>
      </div>
    </aside>
  );
};
