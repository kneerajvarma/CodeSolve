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
        'fixed top-14 left-0 bottom-0 z-30 w-56 border-r bg-zinc-950 border-zinc-800 text-zinc-300 dark:bg-zinc-950 dark:border-zinc-800 light:bg-zinc-50 light:border-zinc-200 light:text-zinc-700 transition-all duration-200 ease-in-out flex flex-col justify-between overflow-y-auto',
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-56'
      )}
    >
      <div className="p-3 space-y-4">
        {/* Quick Performance Summary Card */}
        {user && (
          <div className="p-3 rounded-md bg-zinc-900 border border-zinc-800 text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-zinc-400 font-medium flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-400" /> Weekly Goal
              </span>
              <span className="font-mono text-zinc-200 font-semibold">6/10 Solved</span>
            </div>
            <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-[60%]" />
            </div>
          </div>
        )}

        {/* Main Navigation Group */}
        <div>
          <p className="text-[10px] font-mono uppercase text-zinc-500 px-2.5 mb-1.5 font-semibold tracking-wider">
            Platform Navigation
          </p>
          <nav className="space-y-0.5">
            {MAIN_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onCloseMobile}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center justify-between px-2.5 py-2 rounded-md text-xs font-medium transition-colors',
                      isActive
                        ? 'bg-zinc-800 text-zinc-100 font-semibold'
                        : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
                    )
                  }
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 text-zinc-400" />
                    <span>{item.title}</span>
                  </div>
                  {item.badge && (
                    <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-zinc-800/80 text-zinc-400 border border-zinc-700/50">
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
                    'flex items-center justify-between px-2.5 py-2 rounded-md text-xs font-medium transition-colors mt-1',
                    isActive
                      ? 'bg-indigo-600/20 text-indigo-300 font-semibold border border-indigo-500/30'
                      : 'text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10'
                  )
                }
              >
                <div className="flex items-center gap-2.5">
                  <Shield className="w-4 h-4 text-indigo-400" />
                  <span>Admin Panel</span>
                </div>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  PRO
                </span>
              </NavLink>
            )}
          </nav>
        </div>

        {/* Developer Resources Group */}
        <div className="pt-3 border-t border-zinc-800">
          <p className="text-[10px] font-mono uppercase text-zinc-500 px-2.5 mb-1.5 font-semibold tracking-wider">
            Documentation
          </p>
          <div className="space-y-0.5 text-xs text-zinc-400">
            <a
              href="https://docs.oracle.com/en/java/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-2.5 py-1.5 rounded hover:bg-zinc-900 hover:text-zinc-200 transition-colors"
            >
              <Terminal className="w-3.5 h-3.5 text-zinc-500" />
              <span>Standard Libraries</span>
            </a>
            <Link
              to="/contests"
              onClick={onCloseMobile}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded hover:bg-zinc-900 hover:text-zinc-200 transition-colors"
            >
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
              <span>Weekly Contest #42</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer Info inside Sidebar */}
      <div className="p-3 border-t border-zinc-800 text-[11px] font-mono text-zinc-500 flex items-center justify-between">
        <span>CodeSolve v1.0</span>
        <span className="inline-flex items-center gap-1 text-emerald-400 text-[10px]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Judge Ready
        </span>
      </div>
    </aside>
  );
};
