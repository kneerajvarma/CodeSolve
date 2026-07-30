import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Trophy,
  Flame,
  Zap,
  Clock,
  TrendingUp,
  Award,
  ArrowRight,
  Code2,
  Star,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Calendar,
  Sparkles,
  ChevronRight,
  Shield,
  Target,
  BarChart3,
  Users,
  Compass,
  ArrowUpRight,
  Play
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'overview' | 'contests' | 'activity'>('overview');
  const [registeredContest, setRegisteredContest] = useState<boolean>(true);

  // Compute Star Rating based on rating score
  const rating = user?.rating || 1850;
  
  const getStarDetails = (score: number) => {
    if (score >= 2500) return { stars: '7★', title: '7-Star (Grandmaster)', color: 'text-red-500', bg: 'bg-red-500/10 border-red-500/30', div: 'Division 1' };
    if (score >= 2200) return { stars: '6★', title: '6-Star (Master)', color: 'text-orange-500', bg: 'bg-orange-500/10 border-orange-500/30', div: 'Division 1' };
    if (score >= 2000) return { stars: '5★', title: '5-Star (Candidate Master)', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/30', div: 'Division 1' };
    if (score >= 1800) return { stars: '4★', title: '4-Star (Expert)', color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/30', div: 'Division 2' };
    if (score >= 1600) return { stars: '3★', title: '3-Star (Specialist)', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/30', div: 'Division 3' };
    if (score >= 1400) return { stars: '2★', title: '2-Star (Pupil)', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30', div: 'Division 3' };
    return { stars: '1★', title: '1-Star (Beginner)', color: 'text-zinc-400', bg: 'bg-zinc-500/10 border-zinc-500/30', div: 'Division 4' };
  };

  const starDetails = getStarDetails(rating);

  const handleStartPractice = () => {
    toast.success('Launching practice arena');
    navigate('/problems/p-1');
  };

  const handleRegisterContest = () => {
    setRegisteredContest(!registeredContest);
    if (!registeredContest) {
      toast.success('Successfully registered for Starters 142!');
    } else {
      toast.error('Unregistered from contest');
    }
  };

  // Mock Activity Heatmap data for 52 weeks (364 days)
  const heatmapDays = Array.from({ length: 140 }, (_, i) => {
    const count = (i % 7 === 0 || i % 11 === 0 || i % 13 === 0) ? Math.floor((i * 3) % 7) : 0;
    return count;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Hero User Banner */}
      <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-zinc-900 via-zinc-900/95 to-indigo-950/40 border border-zinc-800 p-6 shadow-2xl">
        {/* Glow overlay */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* User Info & Rating Star Badge */}
          <div className="flex items-start md:items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-xl bg-indigo-600/20 border-2 border-indigo-500/30 text-indigo-400 flex items-center justify-center font-bold text-2xl uppercase shadow-md shrink-0">
                {user?.username ? user.username.charAt(0) : 'C'}
              </div>
              <span className={`absolute -bottom-2 -right-2 px-2 py-0.5 rounded text-[10px] font-black font-mono border ${starDetails.bg} ${starDetails.color}`}>
                {starDetails.stars}
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-extrabold text-zinc-100 tracking-tight">
                  {user?.username || 'Competitive Coder'}
                </h1>
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${starDetails.bg} ${starDetails.color}`}>
                  {starDetails.stars} {starDetails.title}
                </span>
                <span className="px-2 py-0.5 bg-zinc-800 text-zinc-300 rounded text-[10px] font-mono font-medium border border-zinc-700">
                  {starDetails.div}
                </span>
              </div>

              <div className="flex items-center gap-4 mt-2 text-xs text-zinc-400 flex-wrap">
                <span className="flex items-center gap-1 font-mono">
                  <Trophy className="w-3.5 h-3.5 text-amber-400" /> Global Rank: <strong className="text-zinc-200">#{user?.globalRank || 128}</strong>
                </span>
                <span className="text-zinc-700">•</span>
                <span className="flex items-center gap-1 font-mono">
                  <Shield className="w-3.5 h-3.5 text-indigo-400" /> Country Rank (🇮🇳): <strong className="text-zinc-200">#14</strong>
                </span>
                <span className="text-zinc-700">•</span>
                <span className="flex items-center gap-1 font-mono">
                  <Flame className="w-3.5 h-3.5 text-rose-400" /> Streak: <strong className="text-zinc-200">14 Days</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-3 shrink-0">
            <Button
              variant="primary"
              onClick={handleStartPractice}
              icon={<Zap className="w-4 h-4 text-amber-300 fill-amber-300" />}
              className="shadow-lg shadow-indigo-600/20"
            >
              Practice Arena
            </Button>
            <Link to="/problems">
              <Button variant="outline" icon={<Code2 className="w-4 h-4" />}>
                Browse Problems
              </Button>
            </Link>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-6 border-t border-zinc-800/80 mt-6 pt-4 text-xs font-semibold text-zinc-400">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-1 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'overview' ? 'border-indigo-500 text-indigo-400' : 'border-transparent hover:text-zinc-200'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" /> Overview
          </button>
          <button
            onClick={() => setActiveTab('contests')}
            className={`pb-1 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'contests' ? 'border-indigo-500 text-indigo-400' : 'border-transparent hover:text-zinc-200'
            }`}
          >
            <Trophy className="w-3.5 h-3.5 text-amber-400" /> Contests & Rating
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`pb-1 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'activity' ? 'border-indigo-500 text-indigo-400' : 'border-transparent hover:text-zinc-200'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-emerald-400" /> Submissions & Heatmap
          </button>
        </div>
      </div>

      {/* Core Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 flex items-center gap-3.5 bg-gradient-to-br from-zinc-900 to-zinc-900/60 border-zinc-800">
          <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
            <Star className="w-5 h-5 fill-purple-400/20" />
          </div>
          <div>
            <p className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider">Contest Rating</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-zinc-100 font-mono">{rating}</span>
              <span className="text-[11px] text-zinc-400 font-mono">Max: <strong className="text-purple-400">1920</strong></span>
            </div>
          </div>
        </Card>

        <Card className="p-4 flex items-center gap-3.5 bg-gradient-to-br from-zinc-900 to-zinc-900/60 border-zinc-800">
          <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider">Fully Solved</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-zinc-100 font-mono">{user?.solvedCount || 142}</span>
              <span className="text-[11px] text-emerald-400 font-mono">Partially: 12</span>
            </div>
          </div>
        </Card>

        <Card className="p-4 flex items-center gap-3.5 bg-gradient-to-br from-zinc-900 to-zinc-900/60 border-zinc-800">
          <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider">Global Rank</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-zinc-100 font-mono">#{user?.globalRank || 128}</span>
              <span className="text-[11px] text-amber-400 font-mono">Top 2%</span>
            </div>
          </div>
        </Card>

        <Card className="p-4 flex items-center gap-3.5 bg-gradient-to-br from-zinc-900 to-zinc-900/60 border-zinc-800">
          <div className="w-11 h-11 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5 fill-rose-500/20" />
          </div>
          <div>
            <p className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider">Current Streak</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-zinc-100 font-mono">14 Days</span>
              <span className="text-[11px] text-zinc-400 font-mono">Max: 28</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Live Contests & Rating Tracks */}
        <div className="lg:col-span-2 space-y-6">

          {/* Featured Live Contest Banner */}
          <Card className="relative overflow-hidden p-5 bg-gradient-to-r from-indigo-950/60 via-zinc-900 to-zinc-900 border-indigo-500/30">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded text-[10px] font-extrabold uppercase animate-pulse">
                    Live Contest
                  </span>
                  <span className="text-xs font-mono text-zinc-400">Starters 142</span>
                </div>
                <h3 className="text-base font-bold text-zinc-100">
                  Starters 142 (Rated for Div 1, Div 2, Div 3 & Div 4)
                </h3>
                <p className="text-xs text-zinc-400 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-indigo-400" /> Starts in: <strong className="text-amber-400 font-mono">02h : 45m : 12s</strong> • Duration: 2 Hours
                </p>
              </div>

              <div className="shrink-0">
                <Button
                  variant={registeredContest ? 'secondary' : 'primary'}
                  onClick={handleRegisterContest}
                  icon={registeredContest ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Play className="w-4 h-4" />}
                >
                  {registeredContest ? 'Registered ✓' : 'Register Now'}
                </Button>
              </div>
            </div>
          </Card>

          {/* Practice by Difficulty Rating Buckets */}
          <Card className="p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
                <Target className="w-4 h-4 text-indigo-400" /> Practice Rating Tracks
              </h3>
              <span className="text-xs font-mono text-zinc-400">Target Rating: {rating + 100}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { range: '500 — 1000', label: 'Beginner Level', count: 48, total: 60, color: 'bg-emerald-500', stars: '1★', text: 'text-emerald-400' },
                { range: '1000 — 1400', label: 'Basic Data Structures', count: 52, total: 70, color: 'bg-blue-500', stars: '2★', text: 'text-blue-400' },
                { range: '1400 — 1800', label: 'Intermediate Algorithms', count: 32, total: 50, color: 'bg-purple-500', stars: '3★ / 4★', text: 'text-purple-400' },
                { range: '1800+', label: 'Advanced Master Track', count: 10, total: 30, color: 'bg-yellow-500', stars: '5★+', text: 'text-yellow-400' },
              ].map((track, i) => (
                <div key={i} className="p-3.5 bg-zinc-950 rounded-lg border border-zinc-800/80 hover:border-zinc-700 transition-colors space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className={`font-mono font-bold text-xs ${track.text}`}>{track.range}</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-800 text-zinc-300 border border-zinc-700">
                      {track.stars}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-zinc-200">{track.label}</p>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] text-zinc-400 font-mono">
                      <span>Progress</span>
                      <span>{track.count} / {track.total} Solved</span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                      <div className={`h-full ${track.color}`} style={{ width: `${(track.count / track.total) * 100}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Submission Heatmap Grid */}
          <Card className="p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-400" /> Submission Activity Heatmap (2026)
              </h3>
              <span className="text-xs font-mono text-emerald-400">542 Submissions in 2026</span>
            </div>

            {/* Heatmap Grid */}
            <div className="pt-2 overflow-x-auto">
              <div className="grid grid-rows-7 grid-flow-col gap-1 min-w-[600px]">
                {heatmapDays.map((val, idx) => {
                  let bg = 'bg-zinc-800/40';
                  if (val === 1) bg = 'bg-emerald-900/60 border border-emerald-800/40';
                  if (val === 2) bg = 'bg-emerald-700/70';
                  if (val >= 3) bg = 'bg-emerald-500';
                  return (
                    <div
                      key={idx}
                      title={`Activity level: ${val}`}
                      className={`w-3.5 h-3.5 rounded-sm ${bg} transition-transform hover:scale-125 cursor-pointer`}
                    />
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-zinc-500 font-mono pt-1">
              <span>Less</span>
              <div className="flex items-center gap-1">
                <span className="w-3 h-3 bg-zinc-800/40 rounded-sm" />
                <span className="w-3 h-3 bg-emerald-900/60 rounded-sm" />
                <span className="w-3 h-3 bg-emerald-700/70 rounded-sm" />
                <span className="w-3 h-3 bg-emerald-500 rounded-sm" />
              </div>
              <span>More</span>
            </div>
          </Card>

          {/* Recent Submissions Feed */}
          <Card className="p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-400" /> Recent Submissions
              </h3>
              <Link to="/problems" className="text-xs text-indigo-400 hover:underline flex items-center gap-1 font-medium">
                View Arena <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="space-y-2">
              {[
                { id: 's-1', code: 'TWOSTR', title: 'Matching Strings', lang: 'C++20', time: '12 mins ago', verdict: 'AC', pts: '100 pts', exec: '0.02s', mem: '3.4M' },
                { id: 's-2', code: 'FLOW001', title: 'Add Two Numbers', lang: 'Java 17', time: '1 hour ago', verdict: 'AC', pts: '100 pts', exec: '0.08s', mem: '12.1M' },
                { id: 's-3', code: 'SUMOR2', title: 'Bitwise OR Substrings', lang: 'Python 3', time: 'Yesterday', verdict: 'WA', pts: '0 pts', exec: '0.14s', mem: '8.2M' },
                { id: 's-4', code: 'GCDQ', title: 'GCD Queries', lang: 'C++20', time: '2 days ago', verdict: 'AC', pts: '100 pts', exec: '0.04s', mem: '4.1M' },
              ].map((sub) => (
                <div key={sub.id} className="p-3 bg-zinc-950 rounded-lg border border-zinc-800/80 flex items-center justify-between text-xs hover:border-zinc-700 transition-colors">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-extrabold px-1.5 py-0.5 bg-zinc-800 text-indigo-300 rounded border border-zinc-700">
                        {sub.code}
                      </span>
                      <Link to="/problems/p-1" className="font-semibold text-zinc-200 hover:text-indigo-400 transition-colors">
                        {sub.title}
                      </Link>
                    </div>
                    <p className="text-[11px] text-zinc-500 font-mono">
                      {sub.lang} • {sub.exec} • {sub.mem} • {sub.time}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-zinc-300">{sub.pts}</span>
                    <span className={`font-mono px-2.5 py-1 rounded text-[10px] font-black border ${
                      sub.verdict === 'AC' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                    }`}>
                      {sub.verdict === 'AC' ? '100 / 100 (AC)' : '0 / 100 (WA)'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

        </div>

        {/* Right Sidebar: Upcoming Contests & Contest Rating Graph */}
        <div className="space-y-6">

          {/* Upcoming Contests List */}
          <Card className="p-5 space-y-4">
            <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2 border-b border-zinc-800 pb-3">
              <Trophy className="w-4 h-4 text-amber-400" /> Upcoming Contests
            </h3>

            <div className="space-y-3">
              {[
                { name: 'Starters 143', div: 'Div 1, 2, 3 & 4', time: 'Wed 8:00 PM IST', duration: '2 Hours', registered: false },
                { name: 'Cook-Off July 2026', div: 'Div 1 & Div 2', time: 'Sun 9:30 PM IST', duration: '2.5 Hours', registered: false },
                { name: 'Long Challenge August', div: 'All Divisions', time: 'Aug 5, 8:00 PM IST', duration: '3 Days', registered: false },
              ].map((contest, i) => (
                <div key={i} className="p-3 bg-zinc-950 rounded-lg border border-zinc-800/80 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-zinc-200">{contest.name}</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      Rated
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-400 space-y-0.5 font-mono">
                    <p>{contest.div}</p>
                    <p className="text-zinc-500">{contest.time} ({contest.duration})</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toast.success(`Set reminder for ${contest.name}`)}
                    className="w-full py-1 text-xs font-semibold bg-zinc-900 hover:bg-zinc-800 text-indigo-300 border border-zinc-700 rounded transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Clock className="w-3 h-3 text-indigo-400" /> Remind Me
                  </button>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Contest Rating History */}
          <Card className="p-5 space-y-4">
            <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2 border-b border-zinc-800 pb-3">
              <TrendingUp className="w-4 h-4 text-purple-400" /> Rating History & Performance
            </h3>

            <div className="space-y-2.5">
              {[
                { contest: 'Starters 141', rank: '#42', delta: '+68', rating: 1850, color: 'text-emerald-400' },
                { contest: 'Cook-Off 87', rank: '#112', delta: '+42', rating: 1782, color: 'text-emerald-400' },
                { contest: 'Starters 140', rank: '#304', delta: '-15', rating: 1740, color: 'text-rose-400' },
                { contest: 'Starters 139', rank: '#88', delta: '+85', rating: 1755, color: 'text-emerald-400' },
              ].map((c, i) => (
                <div key={i} className="p-2.5 bg-zinc-950 rounded border border-zinc-800/80 flex items-center justify-between text-xs font-mono">
                  <div>
                    <p className="font-semibold text-zinc-200">{c.contest}</p>
                    <p className="text-[10px] text-zinc-500">Rank: {c.rank}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${c.color}`}>{c.delta}</p>
                    <p className="text-[10px] text-zinc-400">{c.rating}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Platform Division Badges */}
          <Card className="p-5 space-y-3">
            <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-2 border-b border-zinc-800 pb-3">
              <Award className="w-4 h-4 text-amber-400" /> Platform Badges
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 bg-zinc-950 rounded border border-zinc-800 text-center space-y-1">
                <span className="text-xl">🌟</span>
                <p className="font-bold text-zinc-200 text-[11px]">4-Star Coder</p>
                <p className="text-[10px] text-zinc-500">Rating &ge; 1800</p>
              </div>
              <div className="p-2.5 bg-zinc-950 rounded border border-zinc-800 text-center space-y-1">
                <span className="text-xl">🔥</span>
                <p className="font-bold text-zinc-200 text-[11px]">14-Day Streak</p>
                <p className="text-[10px] text-zinc-500">Daily Solver</p>
              </div>
            </div>
          </Card>

        </div>
      </div>
    </div>
  );
};
