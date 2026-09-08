import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../common/Navbar';
import { Sidebar } from '../common/Sidebar';
import { Footer } from '../common/Footer';
import { Toaster } from 'react-hot-toast';

export const MainLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const isLandingPage =
    location.pathname === '/' ||
    location.pathname === '/welcome' ||
    location.pathname === '/landing';

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/80 text-slate-900 dark:bg-zinc-950 dark:text-zinc-100 transition-colors font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* Toast Notification Container */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: '#18181b',
            color: '#f4f4f5',
            border: '1px solid #27272a',
            fontSize: '0.875rem',
            borderRadius: '0.75rem',
          },
          success: {
            iconTheme: {
              primary: '#10b981',
              secondary: '#18181b',
            },
          },
          error: {
            iconTheme: {
              primary: '#f43f5e',
              secondary: '#18181b',
            },
          },
        }}
      />

      {/* Top Navigation */}
      <Navbar onToggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />

      <div className="flex flex-1 pt-0 relative">
        {/* Sidebar Navigation - Hidden on Landing Page */}
        {!isLandingPage && (
          <Sidebar isOpen={isSidebarOpen} onCloseMobile={() => setIsSidebarOpen(false)} />
        )}

        {/* Backdrop for Mobile Sidebar */}
        {!isLandingPage && isSidebarOpen && (
          <div
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-20 lg:hidden"
          />
        )}

        {/* Main Content Area */}
        <main
          className={`flex-1 flex flex-col min-w-0 min-h-[calc(100vh-4rem)] ${
            isLandingPage ? 'w-full' : 'lg:pl-64'
          }`}
        >
          <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            <Outlet />
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
};
