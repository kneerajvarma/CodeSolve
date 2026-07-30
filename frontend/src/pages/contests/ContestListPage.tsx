import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Trophy,
  Clock,
  Users,
  Flame,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Swords,
  Calendar,
  Award,
  Zap,
  Play
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import toast from 'react-hot-toast';

export const ContestListPage: React.FC = () => {
  const navigate = useNavigate();

  // Ticking live countdown timer
  const [timeLeft, setTimeLeft] = useState(6285); // 1h 44m 45s in seconds
  const [registeredMap, setRegisteredMap] = useState<Record<string, boolean>>({});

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

  const handleToggleRegister = (contestId: string, contestName: string) => {
    const newState = !registeredMap[contestId];
    setRegisteredMap((prev) => ({ ...prev, [contestId]: newState }));
    if (newState) {
      toast.success(`Successfully registered for ${contestName}! Reminder set.`);
    } else {
      toast.error(`Cancelled registration for ${contestName}`);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-zinc-900 via-zinc-900/95 to-indigo-950/40 border border-zinc-800 p-6 shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-500/10 text-rose-400 border border-rose-500/30 animate-pulse flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" /> Live Contests
              </span>
              <span className="text-xs font-mono text-zinc-400">CodeSolve Arena</span>
            </div>
            <h1 className="text-2xl font-black text-zinc-100 tracking-tight flex items-center gap-2">
              <Swords className="w-6 h-6 text-indigo-400" />
              Weekly Algorithmic Contests
            </h1>
            <p className="text-xs text-zinc-400 mt-1 max-w-2xl">
              Test your problem-solving skills against competitive coders worldwide in real-time speed programming challenges.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 bg-zinc-950/80 rounded-lg border border-zinc-800 text-center font-mono">
              <p className="text-[10px] text-zinc-500 uppercase">Active Contestants</p>
              <p className="text-base font-bold text-emerald-400">1,428 Live</p>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Live Contest Arena Card */}
      <Card className="relative overflow-hidden p-6 bg-gradient-to-br from-indigo-950/40 via-zinc-900 to-zinc-900 border-indigo-500/40 shadow-xl space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-1 bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded text-xs font-extrabold font-mono uppercase flex items-center gap-1.5 animate-pulse">
                <span className="w-2 h-2 rounded-full bg-rose-500" /> LIVE NOW
              </span>
              <span className="px-2 py-0.5 bg-zinc-800 text-zinc-300 rounded text-[11px] font-mono border border-zinc-700">
                Div 1, Div 2, Div 3 & Div 4
              </span>
              <span className="px-2 py-0.5 bg-amber-500/10 text-amber-400 rounded text-[11px] font-mono border border-amber-500/20">
                Rated Challenge
              </span>
            </div>

            <h2 className="text-xl font-bold text-zinc-100">
              Weekly Contest #42 — Speed & Optimization Sprint
            </h2>
            <p className="text-xs text-zinc-400 max-w-xl">
              4 Algorithmic problems ranging from Basic Arrays to Dynamic Programming & Graph Traversal. Max score: 1000 pts.
            </p>

            <div className="flex items-center gap-6 pt-1 text-xs text-zinc-400 flex-wrap font-mono">
              <span className="flex items-center gap-1.5 text-amber-400">
                <Clock className="w-4 h-4" /> Remaining: <strong className="text-zinc-100 text-sm font-bold">{formatTimer(timeLeft)}</strong>
              </span>
              <span className="flex items-center gap-1.5 text-zinc-300">
                <Users className="w-4 h-4 text-indigo-400" /> 1,428 Participants
              </span>
              <span className="flex items-center gap-1.5 text-zinc-300">
                <Trophy className="w-4 h-4 text-amber-400" /> 4 Problems (1000 Pts)
              </span>
            </div>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Button
              variant="primary"
              onClick={() => navigate('/contests/c-42')}
              icon={<Play className="w-4 h-4 text-amber-300 fill-amber-300" />}
              className="py-3 px-6 text-sm font-bold shadow-lg shadow-indigo-600/30"
            >
              Enter Contest Arena
            </Button>
          </div>
        </div>
      </Card>

      {/* Upcoming Contests Grid */}
      <div className="space-y-4">
        <h2 className="text-base font-bold text-zinc-100 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-indigo-400" /> Upcoming Contests Schedule
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              id: 'c-43',
              title: 'Weekly Contest #43',
              div: 'Div 1, Div 2 & Div 3',
              time: 'Sunday, 8:00 PM IST',
              duration: '2 Hours',
              problems: '4 Problems',
              rating: 'Rated'
            },
            {
              id: 'c-bw-18',
              title: 'Biweekly Speed Sprint #18',
              div: 'All Divisions',
              time: 'Wednesday, 9:30 PM IST',
              duration: '1.5 Hours',
              problems: '4 Problems',
              rating: 'Rated'
            },
            {
              id: 'c-aug-long',
              title: 'August Long Challenge 2026',
              div: 'Div 1 & Div 2',
              time: 'Aug 5, 8:00 PM IST',
              duration: '3 Days',
              problems: '8 Problems',
              rating: 'Rated'
            }
          ].map((c) => {
            const isReg = registeredMap[c.id];
            return (
              <Card key={c.id} className="p-5 space-y-3 bg-gradient-to-b from-zinc-900 to-zinc-950 border-zinc-800/80 hover:border-zinc-700 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">
                    {c.div}
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold">
                    {c.rating}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-zinc-100">{c.title}</h3>
                  <p className="text-xs text-zinc-400 font-mono mt-1 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-indigo-400" /> {c.time}
                  </p>
                  <p className="text-[11px] text-zinc-500 font-mono mt-0.5">
                    Duration: {c.duration} • {c.problems}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleRegister(c.id, c.title)}
                  className={`w-full py-2 px-3 text-xs font-semibold rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer border ${
                    isReg
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
                      : 'bg-zinc-900 border-zinc-700 text-zinc-200 hover:bg-zinc-800'
                  }`}
                >
                  {isReg ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Registered (Reminder Set)</span>
                    </>
                  ) : (
                    <>
                      <Clock className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Register for Contest</span>
                    </>
                  )}
                </button>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Past Contests Archive */}
      <Card className="p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
          <h2 className="text-base font-bold text-zinc-100 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" /> Past Contests Archive
          </h2>
          <span className="text-xs font-mono text-zinc-400">41 Contests Archived</span>
        </div>

        <div className="space-y-2.5">
          {[
            { id: 'c-41', title: 'Weekly Contest #41', date: 'Jul 21, 2026', winner: 'sarah_algo', topScore: '1000/1000', users: 1540 },
            { id: 'c-40', title: 'Weekly Contest #40', date: 'Jul 14, 2026', winner: 'dev_guru', topScore: '1000/1000', users: 1390 },
            { id: 'c-39', title: 'Weekly Contest #39', date: 'Jul 07, 2026', winner: 'alex_coder', topScore: '900/1000', users: 1210 }
          ].map((past) => (
            <div key={past.id} className="p-3 bg-zinc-950 rounded-lg border border-zinc-800/80 flex items-center justify-between text-xs hover:border-zinc-700 transition-colors flex-wrap gap-2">
              <div>
                <Link to="/contests/c-42" className="font-bold text-zinc-200 hover:text-indigo-400 transition-colors">
                  {past.title}
                </Link>
                <p className="text-[11px] text-zinc-500 font-mono mt-0.5">
                  Ended on {past.date} • {past.users} Participants
                </p>
              </div>

              <div className="flex items-center gap-4 text-right font-mono">
                <div>
                  <span className="text-[10px] text-zinc-500 block uppercase">1st Place Winner</span>
                  <span className="font-semibold text-amber-400">🥇 {past.winner}</span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/contests/c-42')}
                  className="px-2.5 py-1 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 rounded text-xs font-semibold cursor-pointer"
                >
                  View Standings
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
