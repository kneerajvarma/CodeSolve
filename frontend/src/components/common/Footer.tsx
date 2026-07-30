import React from 'react';
import { Code2, Github, Globe, Shield, Terminal, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t bg-zinc-950/90 border-zinc-800/80 text-zinc-400 text-xs dark:bg-zinc-950/90 dark:border-zinc-800/80 light:bg-zinc-100 light:border-zinc-200 light:text-zinc-600 transition-colors mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
              <Code2 className="w-3.5 h-3.5" />
            </div>
            <span className="font-semibold text-zinc-200 dark:text-zinc-200 light:text-zinc-800">
              CodeSolve
            </span>
            <span className="text-zinc-600">•</span>
            <span>Coding Challenge & Performance Evaluation System</span>
          </div>

          <div className="flex items-center gap-6 text-zinc-400">
            <a href="#privacy" className="hover:text-zinc-200 transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-zinc-200 transition-colors">
              Terms of Service
            </a>
            <a href="#judge-status" className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Judge Status: Operational</span>
            </a>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-zinc-900 dark:border-zinc-900 light:border-zinc-200/80 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-500">
          <p>© {new Date().getFullYear()} CodeSolve. Built with React & Spring Boot architecture.</p>
        </div>
      </div>
    </footer>
  );
};
