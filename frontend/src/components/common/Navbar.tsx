import React, { useState, useEffect, useRef } from 'react';
import { Link as RouterLink, useNavigate as useNav } from 'react-router-dom';
import {
  Code2,
  Search,
  User,
  LogOut,
  Menu,
  Bell,
  ChevronDown,
  CheckCircle2,
  Shield
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';
import { ThemeToggle } from './ThemeToggle';

interface NavbarProps {
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNav();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  const [notifications, setNotifications] = useState([
    {
      id: 'n-1',
      title: 'Starters 142 Pre-Contest Email Alert',
      desc: 'Automated pre-contest reminder email dispatched for Starters 142.',
      time: '15 mins ago',
      read: false,
      type: 'contest',
      link: '/contests'
    },
    {
      id: 'n-2',
      title: 'Submission Accepted (100/100 AC)',
      desc: 'Your C++20 solution for "Matching Strings" passed all test cases.',
      time: '1 hour ago',
      read: false,
      type: 'submission',
      link: '/problems'
    },
    {
      id: 'n-3',
      title: 'Weekly Ranking Update',
      desc: 'You reached Rank #42 in Weekly Contest Sprint!',
      time: 'Yesterday',
      read: true,
      type: 'rank',
      link: '/leaderboard'
    }
  ]);

  // Keyboard shortcut Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/problems?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleLogout = () => {
    setIsProfileMenuOpen(false);
    logout();
    toast.success('Signed out successfully');
    navigate('/login');
  };

  const handleNotificationsClick = () => {
    setIsNotificationsOpen((prev) => !prev);
    setIsProfileMenuOpen(false);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success('All notifications marked as read');
  };

  const handleClearNotifications = () => {
    setNotifications([]);
    toast.success('Notifications cleared');
  };

  const handleNotificationSelect = (link: string, id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    setIsNotificationsOpen(false);
    navigate(link);
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/90 backdrop-blur-md border-slate-200/80 text-slate-900 dark:bg-zinc-950/90 dark:border-zinc-800 dark:text-zinc-100 transition-colors shadow-[0_1px_2px_0_rgba(0,0,0,0.02)]">
      <div className="flex items-center justify-between h-14 px-4 md:px-6">
        {/* Left Section: Logo & Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800/80 focus:outline-none focus:ring-2 focus:ring-slate-300 dark:focus:ring-zinc-700 transition-colors cursor-pointer"
            aria-label="Toggle Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          <RouterLink to="/" className="flex items-center gap-2.5 font-bold text-base tracking-tight group">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <Code2 className="w-4 h-4" />
            </div>
            <span className="font-extrabold text-slate-900 dark:text-zinc-100 text-base tracking-tight">
              CodeSolve
            </span>
          </RouterLink>
        </div>

        {/* Middle Section: Quick Search */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-zinc-500" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search problems, topics, algorithms... (⌘K)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-100/90 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg pl-9 pr-12 py-1.5 text-xs text-slate-800 dark:text-zinc-200 placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:bg-white dark:focus:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-xs"
            />
            <kbd className="hidden sm:inline-block absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono text-slate-500 dark:text-zinc-400 bg-white dark:bg-zinc-800 px-1.5 py-0.5 rounded border border-slate-200 dark:border-zinc-700/60 shadow-xs pointer-events-none">
              ⌘K
            </kbd>
          </div>
        </form>

        {/* Right Section: Actions & Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Toggle Button */}
          <ThemeToggle />

          {/* Notifications */}
          <div className="relative" ref={notificationsRef}>
            <button
              onClick={handleNotificationsClick}
              className="relative p-1.5 rounded-md text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-zinc-800/80 focus:outline-none transition-colors cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
              )}
            </button>

            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-xl p-3 z-50 text-xs space-y-2.5">
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-zinc-900 dark:text-zinc-100">Notifications</span>
                    <span className="text-[10px] bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/30 px-1.5 py-0.5 rounded font-mono font-semibold">
                      {unreadCount} Unread
                    </span>
                  </div>
                  {notifications.length > 0 && (
                    <div className="flex items-center gap-2 text-[11px]">
                      <button
                        onClick={handleMarkAllRead}
                        className="text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                      >
                        Mark read
                      </button>
                      <button
                        onClick={handleClearNotifications}
                        className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>
                  )}
                </div>

                {notifications.length === 0 ? (
                  <div className="py-6 text-center text-zinc-400 dark:text-zinc-500 font-mono text-[11px]">
                    No notifications right now 🎉
                  </div>
                ) : (
                  <div className="space-y-2 max-h-72 overflow-y-auto pr-0.5">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => handleNotificationSelect(n.link, n.id)}
                        className={`p-2.5 rounded-lg border transition-colors cursor-pointer flex items-start gap-2.5 ${
                          !n.read
                            ? 'bg-indigo-50/50 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-500/30'
                            : 'bg-zinc-50/50 dark:bg-zinc-950/50 border-zinc-200 dark:border-zinc-800/80 hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50'
                        }`}
                      >
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${!n.read ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-400 dark:text-zinc-500'}`} />
                        <div className="space-y-0.5 min-w-0">
                          <p className="font-bold text-zinc-900 dark:text-zinc-100 truncate">{n.title}</p>
                          <p className="text-zinc-600 dark:text-zinc-400 text-[11px] leading-snug">{n.desc}</p>
                          <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-mono block pt-0.5">{n.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {isAuthenticated && user ? (
            <div className="relative" ref={profileMenuRef}>
              <button
                onClick={() => {
                  setIsProfileMenuOpen((prev) => !prev);
                  setIsNotificationsOpen(false);
                }}
                className="flex items-center gap-2 p-1 rounded-md border border-zinc-300 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700 bg-zinc-100 dark:bg-zinc-900/80 hover:bg-zinc-200 dark:hover:bg-zinc-800/80 transition-all focus:outline-none cursor-pointer"
              >
                <div className="w-6 h-6 rounded bg-indigo-600/20 border border-indigo-500/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-[11px] uppercase">
                  {user.username ? user.username.charAt(0) : <User className="w-3.5 h-3.5" />}
                </div>
                <span className="hidden sm:inline-block text-xs font-medium max-w-[100px] truncate text-zinc-700 dark:text-zinc-200">
                  {user.username}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
              </button>

              {/* Profile Dropdown */}
              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md shadow-lg py-1 z-50 text-xs">
                  <div className="px-3 py-2 border-b border-zinc-200 dark:border-zinc-800">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-zinc-900 dark:text-zinc-200 truncate">
                        {user.username}
                      </p>
                      {user.role === 'ADMIN' && (
                        <span className="text-[9px] bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 font-mono px-1 py-0.2 rounded border border-indigo-500/30">
                          ADMIN
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">{user.email}</p>
                  </div>

                  <RouterLink
                    to="/dashboard"
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <User className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                    <span>Dashboard</span>
                  </RouterLink>

                  <RouterLink
                    to="/profile"
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <User className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
                    <span>My Profile</span>
                  </RouterLink>

                  <RouterLink
                    to="/register"
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
                  >
                    <User className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>Register New Account</span>
                  </RouterLink>

                  {user.role === 'ADMIN' && (
                    <RouterLink
                      to="/admin"
                      onClick={() => setIsProfileMenuOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 transition-colors"
                    >
                      <Shield className="w-3.5 h-3.5" />
                      <span>Admin Panel</span>
                    </RouterLink>
                  )}

                  <div className="my-1 border-t border-zinc-200 dark:border-zinc-800" />

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors text-left cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <RouterLink
                to="/login"
                className="text-xs font-medium px-2.5 py-1 text-slate-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-white transition-colors"
              >
                Log In
              </RouterLink>
              <RouterLink
                to="/register"
                className="text-xs font-medium px-3 py-1 rounded bg-indigo-600 hover:bg-indigo-500 text-white shadow-sm transition-all"
              >
                Register
              </RouterLink>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
