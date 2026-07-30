import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Home, Code2 } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6">
      <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-2xl flex items-center justify-center mb-4">
        <AlertTriangle className="w-8 h-8" />
      </div>
      <h1 className="text-3xl font-extrabold text-zinc-100 font-mono">404 - Page Not Found</h1>
      <p className="text-sm text-zinc-400 max-w-md mt-2 mb-6">
        The route or algorithm resource you are looking for does not exist or has been relocated.
      </p>
      <Link to="/problems">
        <Button variant="primary" icon={<Home className="w-4 h-4" />}>
          Return to Problems
        </Button>
      </Link>
    </div>
  );
};
