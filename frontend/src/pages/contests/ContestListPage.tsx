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
  Play,
  Mail
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { contestService } from '../../services/contestService';
import toast from 'react-hot-toast';

export const ContestListPage: React.FC = () => {
  const navigate = useNavigate();

  const [timeLeft, setTimeLeft] = useState(6285); // 1h 44m 45s in seconds
  const [registeredMap, setRegisteredMap] = useState<Record<string, boolean>>({});
  const [participantCount, setParticipantCount] = useState<number>(1);
  const [upcomingCounts, setUpcomingCounts] = useState<Record<string, number>>({
    'c-43': 0,
    'c-bw-18': 0,
    'c-aug-long': 0,
  });

  useEffect(() => {
    contestService.getParticipantCount('c-42').then((count) => {
      setParticipantCount(count);
    }).catch(() => {});

    ['c-43', 'c-bw-18', 'c-aug-long'].forEach((cid) => {
      contestService.getParticipantCount(cid).then((count) => {
        setUpcomingCounts((prev) => ({ ...prev, [cid]: count }));
      }).catch(() => {});
    });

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

  const handleToggleRegister = async (contestId: string, contestName: string) => {
    const newState = !registeredMap[contestId];
    setRegisteredMap((prev) => ({ ...prev, [contestId]: newState }));
    if (newState) {
      const res = await contestService.registerForContest(contestId);
      if (contestId === 'c-42') setParticipantCount((prev) => prev + 1);
      setUpcomingCounts((prev) => ({ ...prev, [contestId]: (prev[contestId] || 500) + 1 }));
      toast.success(`Registered for ${contestName}! Pre-contest reminder sent to email. 📧`);
    } else {
      if (contestId === 'c-42') setParticipantCount((prev) => Math.max(1, prev - 1));
      setUpcomingCounts((prev) => ({ ...prev, [contestId]: Math.max(1, (prev[contestId] || 500) - 1) }));
      toast.error(`Cancelled registration for ${contestName}`);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-50/90 via-purple-50/40 to-slate-50 border border-indigo-100/80 dark:bg-gradient-to-r dark:from-zinc-900 dark:via-zinc-900/95 dark:to-indigo-950/40 dark:border-zinc-800 p-6 shadow-sm dark:shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-500/30 animate-pulse flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" /> Live Contests
              </span>
              <span className="text-xs font-mono text-slate-600 dark:text-zinc-400">CodeSolve Arena</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-zinc-100 tracking-tight flex items-center gap-2">
              <Swords className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              Weekly Algorithmic Contests
            </h1>
            <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1 max-w-2xl">
              Test your problem-solving skills against competitive coders worldwide in real-time speed programming challenges.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 bg-white/80 dark:bg-zinc-950/80 rounded-lg border border-slate-200 dark:border-zinc-800 text-center font-mono shadow-xs">
              <p className="text-[10px] text-slate-500 dark:text-zinc-500 uppercase font-semibold">Active Contestants</p>
              <p className="text-base font-bold text-emerald-600 dark:text-emerald-400">{participantCount.toLocaleString()} Live</p>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Live Contest Arena Card */}
      <Card className="relative overflow-hidden p-6 bg-gradient-to-br from-indigo-50/90 via-white to-white border-indigo-200 dark:from-indigo-950/40 dark:via-zinc-900 dark:to-zinc-900 dark:border-indigo-500/40 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-1 bg-rose-50 dark:bg-rose-500/20 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-500/30 rounded text-xs font-extrabold font-mono uppercase flex items-center gap-1.5 animate-pulse">
                <span className="w-2 h-2 rounded-full bg-rose-500" /> LIVE NOW
              </span>
              <span className="px-2 py-0.5 bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 rounded text-[11px] font-mono border border-slate-200 dark:border-zinc-700">
                Div 1, Div 2, Div 3 & Div 4
              </span>
              <span className="px-2 py-0.5 bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 rounded text-[11px] font-mono border border-amber-200 dark:border-amber-500/20 font-semibold">
                Rated Challenge
              </span>
            </div>

            <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-100">
              Weekly Contest #42 — Speed & Optimization Sprint
            </h2>
            <p className="text-xs text-slate-600 dark:text-zinc-400 max-w-xl">
              4 Algorithmic problems ranging from Basic Arrays to Dynamic Programming & Graph Traversal. Max score: 1000 pts.
            </p>

            <div className="flex items-center gap-6 pt-1 text-xs text-slate-600 dark:text-zinc-400 flex-wrap font-mono">
              <span className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
                <Clock className="w-4 h-4" /> Remaining: <strong className="text-slate-900 dark:text-zinc-100 text-sm font-bold">{formatTimer(timeLeft)}</strong>
              </span>
              <span className="flex items-center gap-1.5 text-slate-700 dark:text-zinc-300">
                <Users className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> {participantCount.toLocaleString()} Participants
              </span>
              <span className="flex items-center gap-1.5 text-slate-700 dark:text-zinc-300">
                <Trophy className="w-4 h-4 text-amber-600 dark:text-amber-400" /> 4 Problems (1000 Pts)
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
        <h2 className="text-base font-bold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /> Upcoming Contests Schedule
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
              <Card key={c.id} className="p-5 space-y-3 bg-white dark:bg-zinc-900 border-slate-200/80 dark:border-zinc-800/80 hover:border-indigo-300 dark:hover:border-zinc-700 transition-colors shadow-[0_1px_3px_0_rgba(0,0,0,0.03)]">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700">
                    {c.div}
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20 font-semibold">
                    {c.rating}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-100">{c.title}</h3>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 font-mono mt-1 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" /> {c.time}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-500 font-mono mt-0.5">
                    Duration: {c.duration} • {c.problems} • <strong className="text-emerald-600 dark:text-emerald-400">{(upcomingCounts[c.id] || 500).toLocaleString()} Enrolled</strong>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleRegister(c.id, c.title)}
                  className={`w-full py-2 px-3 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer border ${
                    isReg
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-500/10 dark:border-emerald-500/30 dark:text-emerald-400'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800'
                  }`}
                >
                  {isReg ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Registered (Reminder Set)</span>
                    </>
                  ) : (
                    <>
                      <Clock className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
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
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500 dark:text-amber-400" /> Past Contests Archive
          </h2>
          <span className="text-xs font-mono text-slate-600 dark:text-zinc-400">41 Contests Archived</span>
        </div>

        <div className="space-y-2.5">
          {[
            { id: 'c-41', title: 'Weekly Contest #41', date: 'Jul 21, 2026', winner: 'sarah_algo', topScore: '1000/1000', users: 1540 },
            { id: 'c-40', title: 'Weekly Contest #40', date: 'Jul 14, 2026', winner: 'dev_guru', topScore: '1000/1000', users: 1390 },
            { id: 'c-39', title: 'Weekly Contest #39', date: 'Jul 07, 2026', winner: 'alex_coder', topScore: '900/1000', users: 1210 }
          ].map((past) => (
            <div key={past.id} className="p-3 bg-slate-50 dark:bg-zinc-950 rounded-lg border border-slate-200 dark:border-zinc-800/80 flex items-center justify-between text-xs hover:border-slate-300 dark:hover:border-zinc-700 transition-colors flex-wrap gap-2">
              <div>
                <Link to="/contests/c-42" className="font-bold text-slate-900 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  {past.title}
                </Link>
                <p className="text-[11px] text-slate-500 dark:text-zinc-500 font-mono mt-0.5">
                  Ended on {past.date} • {past.users} Participants
                </p>
              </div>

              <div className="flex items-center gap-4 text-right font-mono">
                <div>
                  <span className="text-[10px] text-slate-500 dark:text-zinc-500 block uppercase">1st Place Winner</span>
                  <span className="font-semibold text-amber-600 dark:text-amber-400">🥇 {past.winner}</span>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('/contests/c-42')}
                  className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-200 border border-slate-200 dark:border-zinc-700 rounded text-xs font-semibold cursor-pointer"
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
