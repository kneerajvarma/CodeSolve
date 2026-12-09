import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  CheckCircle2,
  Trophy,
  Flame,
  Zap,
  Clock,
  TrendingUp,
  Award,
  ArrowRight,
  Code2
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleStartPractice = () => {
    toast.success('Opening algorithm practice session');
    navigate('/problems/p-1');
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="p-5 rounded-lg bg-zinc-900 border border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-zinc-100 flex items-center gap-2">
            <LayoutDashboard className="w-5 h-5 text-indigo-400" />
            Developer Dashboard
          </h1>
          <p className="text-xs text-zinc-400 mt-1">
            Welcome back, <span className="text-zinc-200 font-semibold">{user?.username}</span>! You have solved <span className="text-emerald-400 font-semibold">{user?.solvedCount || 42} problems</span> so far.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            onClick={handleStartPractice}
            icon={<Zap className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />}
          >
            Solve Problem
          </Button>
          <Link to="/problems">
            <Button variant="outline" icon={<Code2 className="w-3.5 h-3.5" />}>
              Explore All
            </Button>
          </Link>
        </div>
      </div>

      {/* Top Stat Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-3.5 p-4">
          <div className="w-10 h-10 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] text-zinc-400 font-mono uppercase">Solved Problems</p>
            <p className="text-xl font-bold text-zinc-100">{user?.solvedCount || 42}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-3.5 p-4">
          <div className="w-10 h-10 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] text-zinc-400 font-mono uppercase">Global Rank</p>
            <p className="text-xl font-bold text-zinc-100">#{user?.globalRank || 128}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-3.5 p-4">
          <div className="w-10 h-10 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] text-zinc-400 font-mono uppercase">Contest Rating</p>
            <p className="text-xl font-bold text-zinc-100">{user?.rating || 1850}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-3.5 p-4">
          <div className="w-10 h-10 rounded bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] text-zinc-400 font-mono uppercase">Streak</p>
            <p className="text-xl font-bold text-zinc-100">7 Days</p>
          </div>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 space-y-4 p-5">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h2 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-400" /> Recent Submissions
            </h2>
            <Link to="/problems" className="text-xs text-indigo-400 hover:underline flex items-center gap-1 font-medium">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="space-y-2">
            {[
              { id: 'sub-1', problem: 'Two Sum', problemId: 'p-1', lang: 'Java', time: '10 mins ago', status: 'ACCEPTED' },
              { id: 'sub-2', problem: 'Valid Parentheses', problemId: 'p-3', lang: 'Python', time: '1 hour ago', status: 'ACCEPTED' },
              { id: 'sub-3', problem: 'Add Two Numbers', problemId: 'p-2', lang: 'C++', time: 'Yesterday', status: 'WRONG_ANSWER' },
            ].map((s) => (
              <div key={s.id} className="p-3 bg-zinc-950 rounded border border-zinc-800 flex items-center justify-between text-xs hover:border-zinc-700 transition-colors">
                <div>
                  <Link to={`/problems/${s.problemId}`} className="font-semibold text-zinc-200 hover:text-indigo-400 transition-colors">
                    {s.problem}
                  </Link>
                  <p className="text-zinc-500 font-mono text-[11px] mt-0.5">{s.lang} • {s.time}</p>
                </div>
                <span className={`font-mono px-2 py-0.5 rounded text-[10px] font-semibold ${
                  s.status === 'ACCEPTED' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                }`}>
                  {s.status}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4 p-5">
          <h2 className="text-sm font-bold text-zinc-100 flex items-center gap-2 border-b border-zinc-800 pb-3">
            <Award className="w-4 h-4 text-amber-400" /> Achievements
          </h2>
          <div className="space-y-2.5 text-xs">
            <div className="flex items-center gap-3 p-2.5 bg-zinc-950 rounded border border-zinc-800">
              <div className="w-7 h-7 rounded bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs">🥇</div>
              <div>
                <p className="font-medium text-zinc-200">50 Problems Master</p>
                <p className="text-zinc-500 text-[11px]">Solved {user?.solvedCount || 42} problems</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-2.5 bg-zinc-950 rounded border border-zinc-800">
              <div className="w-7 h-7 rounded bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-xs">⚡</div>
              <div>
                <p className="font-medium text-zinc-200">Optimal Runtime</p>
                <p className="text-zinc-500 text-[11px]">Sub-50ms execution time</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
