import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Swords,
  Clock,
  CheckCircle2,
  XCircle,
  Trophy,
  Users,
  Code2,
  ArrowRight,
  ChevronLeft,
  Flame,
  Award,
  Zap,
  BarChart3
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

export const ContestDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState<'problems' | 'standings'>('problems');
  const [timeLeft, setTimeLeft] = useState(6285); // 1h 44m 45s ticking down

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}h : ${mins.toString().padStart(2, '0')}m : ${secs.toString().padStart(2, '0')}s`;
  };

  const CONTEST_PROBLEMS = [
    { id: 'p-1', code: 'PROB_A', title: 'A. Two Sum', score: 100, difficulty: 'EASY', status: 'ACCEPTED', time: '12m 40s' },
    { id: 'p-3', code: 'PROB_B', title: 'B. Valid Parentheses', score: 200, difficulty: 'EASY', status: 'ACCEPTED', time: '28m 15s' },
    { id: 'p-2', code: 'PROB_C', title: 'C. Add Two Numbers', score: 300, difficulty: 'MEDIUM', status: 'UNATTEMPTED', time: '-' },
    { id: 'p-4', code: 'PROB_D', title: 'D. Median of Two Sorted Arrays', score: 400, difficulty: 'HARD', status: 'UNATTEMPTED', time: '-' },
  ];

  const LEADERBOARD_ENTRIES = [
    { rank: 1, name: 'sarah_algo', solved: 4, score: 1000, penalty: '42m 10s', lang: 'C++' },
    { rank: 2, name: 'dev_guru', solved: 4, score: 1000, penalty: '58m 30s', lang: 'Java' },
    { rank: 3, name: 'chen_bits', solved: 3, score: 600, penalty: '35m 12s', lang: 'C++' },
    { rank: 42, name: user?.username || 'You (Coder)', solved: 2, score: 300, penalty: '40m 55s', lang: 'Java', isUser: true },
    { rank: 43, name: 'maria_js', solved: 2, score: 300, penalty: '44m 20s', lang: 'JavaScript' },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Back to Contests button */}
      <Link to="/contests" className="inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-zinc-200 transition-colors font-mono">
        <ChevronLeft className="w-4 h-4" /> Back to Weekly Contests
      </Link>

      {/* Contest Live Header */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-zinc-900 via-zinc-900/95 to-indigo-950/40 border border-indigo-500/30 p-6 shadow-2xl space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase font-mono bg-rose-500/20 text-rose-400 border border-rose-500/30 animate-pulse flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" /> LIVE CONTEST ARENA
              </span>
              <span className="px-2 py-0.5 bg-zinc-800 text-zinc-300 rounded text-[10px] font-mono border border-zinc-700">
                Div 1, Div 2, Div 3 & Div 4
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-zinc-100 tracking-tight">
              Weekly Contest #42
            </h1>
            <p className="text-xs text-zinc-400 mt-1">
              Solve problems, gain points, and raise your global rank rating!
            </p>
          </div>

          {/* Live Timer Card */}
          <div className="p-4 bg-zinc-950/90 rounded-xl border border-zinc-800 flex items-center gap-4 shrink-0">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] text-zinc-400 font-mono uppercase">Contest Time Remaining</p>
              <p className="text-xl font-black text-amber-400 font-mono tracking-wider">
                {formatTimer(timeLeft)}
              </p>
            </div>
          </div>
        </div>

        {/* User Contest Summary Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-zinc-800/80 text-xs font-mono">
          <div className="p-2.5 bg-zinc-950/60 rounded border border-zinc-800/80">
            <span className="text-zinc-500 block text-[10px]">YOUR RANK</span>
            <span className="text-sm font-bold text-amber-400">#42 / 1,428</span>
          </div>
          <div className="p-2.5 bg-zinc-950/60 rounded border border-zinc-800/80">
            <span className="text-zinc-500 block text-[10px]">TOTAL SCORE</span>
            <span className="text-sm font-bold text-indigo-400">300 / 1000 Pts</span>
          </div>
          <div className="p-2.5 bg-zinc-950/60 rounded border border-zinc-800/80">
            <span className="text-zinc-500 block text-[10px]">SOLVED PROBLEMS</span>
            <span className="text-sm font-bold text-emerald-400">2 / 4 Solved</span>
          </div>
          <div className="p-2.5 bg-zinc-950/60 rounded border border-zinc-800/80">
            <span className="text-zinc-500 block text-[10px]">PENALTY TIME</span>
            <span className="text-sm font-bold text-zinc-200">40m 55s</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-4 border-b border-zinc-800 pb-2 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('problems')}
          className={`pb-2 border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === 'problems' ? 'border-indigo-500 text-indigo-400 font-bold' : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Code2 className="w-4 h-4" /> Contest Problems (4)
        </button>
        <button
          onClick={() => setActiveTab('standings')}
          className={`pb-2 border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === 'standings' ? 'border-indigo-500 text-indigo-400 font-bold' : 'border-transparent text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <Trophy className="w-4 h-4 text-amber-400" /> Live Standings & Leaderboard
        </button>
      </div>

      {/* Tab 1: Contest Problems List */}
      {activeTab === 'problems' && (
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h2 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
              <Swords className="w-4 h-4 text-indigo-400" /> Contest Challenge Set
            </h2>
            <span className="text-xs font-mono text-zinc-400">Solve in any order</span>
          </div>

          <div className="space-y-3">
            {CONTEST_PROBLEMS.map((p) => (
              <div
                key={p.id}
                className="p-4 bg-zinc-950 rounded-lg border border-zinc-800/80 flex items-center justify-between gap-4 text-xs hover:border-zinc-700 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-black text-indigo-400">{p.code}</span>
                    <Link to={`/problems/${p.id}`} className="font-bold text-sm text-zinc-100 hover:text-indigo-400 transition-colors">
                      {p.title}
                    </Link>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] font-mono text-zinc-400">
                    <span className="text-amber-400 font-semibold">{p.score} Pts</span>
                    <span>•</span>
                    <span className={
                      p.difficulty === 'EASY' ? 'text-emerald-400' : p.difficulty === 'MEDIUM' ? 'text-amber-400' : 'text-rose-400'
                    }>
                      {p.difficulty}
                    </span>
                    <span>•</span>
                    <span>Time Taken: {p.time}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`px-2.5 py-1 rounded text-[10px] font-black font-mono border ${
                    p.status === 'ACCEPTED'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      : 'bg-zinc-800 text-zinc-400 border-zinc-700'
                  }`}>
                    {p.status === 'ACCEPTED' ? '100 / 100 (AC)' : 'UNATTEMPTED'}
                  </span>

                  <Button
                    variant="primary"
                    onClick={() => {
                      toast.success(`Opening ${p.title} in Contest Editor`);
                      navigate(`/problems/${p.id}`);
                    }}
                    icon={<Zap className="w-3.5 h-3.5" />}
                  >
                    Solve Code
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Tab 2: Live Contest Standings */}
      {activeTab === 'standings' && (
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h2 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" /> Live Standings (Weekly Contest #42)
            </h2>
            <span className="text-xs font-mono text-emerald-400">Updated Real-Time</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-950 font-mono text-zinc-400 border-b border-zinc-800 text-[11px] uppercase">
                <tr>
                  <th className="py-2.5 px-3">Rank</th>
                  <th className="py-2.5 px-3">Contestant</th>
                  <th className="py-2.5 px-3">Solved</th>
                  <th className="py-2.5 px-3">Total Score</th>
                  <th className="py-2.5 px-3">Penalty Time</th>
                  <th className="py-2.5 px-3">Language</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60 font-mono">
                {LEADERBOARD_ENTRIES.map((entry) => (
                  <tr
                    key={entry.rank}
                    className={`hover:bg-zinc-900/60 transition-colors ${
                      entry.isUser ? 'bg-indigo-950/40 border-l-2 border-indigo-500 font-bold' : ''
                    }`}
                  >
                    <td className="py-3 px-3">
                      {entry.rank === 1 ? '🥇 #1' : entry.rank === 2 ? '🥈 #2' : entry.rank === 3 ? '🥉 #3' : `#${entry.rank}`}
                    </td>
                    <td className="py-3 px-3 text-zinc-200">
                      {entry.name} {entry.isUser && <span className="text-[10px] text-indigo-400 ml-1 font-sans">(You)</span>}
                    </td>
                    <td className="py-3 px-3 text-emerald-400 font-bold">{entry.solved} / 4</td>
                    <td className="py-3 px-3 text-indigo-300 font-extrabold">{entry.score} Pts</td>
                    <td className="py-3 px-3 text-zinc-400">{entry.penalty}</td>
                    <td className="py-3 px-3 text-zinc-400">{entry.lang}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};
