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
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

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

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
        setIsNotificationsOpen(false);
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

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-zinc-950 border-zinc-800 text-zinc-100 dark:bg-zinc-950 dark:border-zinc-800 light:bg-white light:border-zinc-200 light:text-zinc-900 transition-colors">
      <div className="flex items-center justify-between h-14 px-4 md:px-6">
        {/* Left Section: Logo & Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleSidebar}
            className="p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800/80 focus:outline-none focus:ring-1 focus:ring-zinc-700 transition-colors cursor-pointer"
            aria-label="Toggle Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          <RouterLink to="/" className="flex items-center gap-2 font-bold text-base tracking-tight group">
            <div className="w-7 h-7 rounded-md bg-indigo-600 flex items-center justify-center text-white">
              <Code2 className="w-4 h-4" />
            </div>
            <span className="font-semibold text-zinc-100 dark:text-zinc-100 light:text-zinc-900 text-base">
              CodeSolve
            </span>
          </RouterLink>
        </div>

        {/* Middle Section: Quick Search */}
        <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search problems, topics, algorithms... (⌘K)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900 dark:bg-zinc-900 light:bg-zinc-100 border border-zinc-800 dark:border-zinc-800 light:border-zinc-300 rounded-md pl-9 pr-12 py-1.5 text-xs text-zinc-200 placeholder:text-zinc-500 focus:outline-none focus:border-zinc-600 transition-all"
            />
            <kbd className="hidden sm:inline-block absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] font-mono text-zinc-500 bg-zinc-800 dark:bg-zinc-800 light:bg-zinc-200 px-1.5 py-0.5 rounded border border-zinc-700/60 pointer-events-none">
              ⌘K
            </kbd>
          </div>
        </form>

        {/* Right Section: Actions & Profile */}
        <div className="flex items-center gap-2 sm:gap-3" ref={dropdownRef}>
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={handleNotificationsClick}
              className="relative p-1.5 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800/80 focus:outline-none transition-colors cursor-pointer"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-indigo-500 rounded-full" />
            </button>

            {isNotificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-zinc-900 dark:bg-zinc-900 light:bg-white border border-zinc-800 dark:border-zinc-800 light:border-zinc-200 rounded-md shadow-lg p-3 z-50 text-xs space-y-2.5">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-2">
                  <span className="font-semibold text-zinc-200 dark:text-zinc-200 light:text-zinc-900">Notifications</span>
                  <span className="text-[10px] bg-zinc-800 text-zinc-300 px-1.5 py-0.5 rounded font-mono">2 Unread</span>
                </div>
                <div className="space-y-2">
                  <div className="p-2 rounded bg-zinc-950 dark:bg-zinc-950 light:bg-zinc-50 border border-zinc-800/80 flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-zinc-200 dark:text-zinc-200 light:text-zinc-800">Submission Accepted</p>
                      <p className="text-zinc-400 text-[11px] mt-0.5">Your solution for "Two Sum" passed all test cases.</p>
                      <span className="text-[10px] text-zinc-500 font-mono mt-1 block">10 mins ago</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {isAuthenticated && user ? (
            <div className="relative">
              <button
                onClick={() => {
                  setIsProfileMenuOpen((prev) => !prev);
                  setIsNotificationsOpen(false);
                }}
                className="flex items-center gap-2 p-1 rounded-md border border-zinc-800 hover:border-zinc-700 bg-zinc-900/80 hover:bg-zinc-800/80 transition-all focus:outline-none cursor-pointer"
              >
                <div className="w-6 h-6 rounded bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center font-bold text-[11px] uppercase">
                  {user.username ? user.username.charAt(0) : <User className="w-3.5 h-3.5" />}
                </div>
                <span className="hidden sm:inline-block text-xs font-medium max-w-[100px] truncate text-zinc-200">
                  {user.username}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
              </button>

              {/* Profile Dropdown */}
              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-zinc-900 dark:bg-zinc-900 light:bg-white border border-zinc-800 dark:border-zinc-800 light:border-zinc-200 rounded-md shadow-lg py-1 z-50 text-xs">
                  <div className="px-3 py-2 border-b border-zinc-800 dark:border-zinc-800 light:border-zinc-100">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-zinc-200 dark:text-zinc-200 light:text-zinc-900 truncate">
                        {user.username}
                      </p>
                      {user.role === 'ADMIN' && (
                        <span className="text-[9px] bg-indigo-500/20 text-indigo-400 font-mono px-1 py-0.2 rounded border border-indigo-500/30">
                          ADMIN
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-zinc-400 truncate">{user.email}</p>
                  </div>

                  <RouterLink
                    to="/dashboard"
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-zinc-300 hover:bg-zinc-800 transition-colors"
                  >
                    <User className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Dashboard</span>
                  </RouterLink>

                  <RouterLink
                    to="/profile"
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-zinc-300 hover:bg-zinc-800 transition-colors"
                  >
                    <User className="w-3.5 h-3.5 text-zinc-400" />
                    <span>My Profile</span>
                  </RouterLink>

                  <RouterLink
                    to="/register"
                    onClick={() => setIsProfileMenuOpen(false)}
                    className="flex items-center gap-2 px-3 py-2 text-indigo-400 hover:bg-indigo-500/10 transition-colors"
                  >
                    <User className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Register New Account</span>
                  </RouterLink>

                  {user.role === 'ADMIN' && (
                    <RouterLink
                      to="/admin"
                      onClick={() => setIsProfileMenuOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 text-indigo-400 hover:bg-indigo-500/10 transition-colors"
                    >
                      <Shield className="w-3.5 h-3.5" />
                      <span>Admin Panel</span>
                    </RouterLink>
                  )}

                  <div className="my-1 border-t border-zinc-800" />

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 text-rose-400 hover:bg-rose-500/10 transition-colors text-left cursor-pointer"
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
                className="text-xs font-medium px-2.5 py-1 text-zinc-300 hover:text-white transition-colors"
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
