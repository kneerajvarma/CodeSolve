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
  Play,
  Mail
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../hooks/useAuth';
import { submissionService, SubmissionRecord } from '../../services/submissionService';
import { SubmissionHeatmap } from '../../components/SubmissionHeatmap';
import { LanguageUsageBreakdown } from '../../components/LanguageUsageBreakdown';
import { RankCertificateModal } from '../../components/RankCertificateModal';
import { contestService } from '../../services/contestService';
import toast from 'react-hot-toast';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'contests' | 'activity'>('overview');
  const [registeredContest, setRegisteredContest] = useState<boolean>(true);
  const [submissionHistory, setSubmissionHistory] = useState<SubmissionRecord[]>([]);
  const [liveParticipantCount, setLiveParticipantCount] = useState<number>(1);

  React.useEffect(() => {
    contestService.getParticipantCount('starters-142').then((count) => {
      setLiveParticipantCount(count);
    }).catch(() => {});

    submissionService.getSubmissionHistory().then((history) => {
      if (history && Array.isArray(history)) {
        setSubmissionHistory(history);
      }
    }).catch(() => {});
  }, []);

  // Compute Star Rating based on rating score
  const rating = user?.rating || 1850;
  
  const getStarDetails = (score: number) => {
    if (score >= 2500) return { stars: '7★', title: '7-Star (Grandmaster)', color: 'text-red-600 dark:text-red-500', bg: 'bg-red-500/10 border-red-500/30', div: 'Division 1' };
    if (score >= 2200) return { stars: '6★', title: '6-Star (Master)', color: 'text-orange-600 dark:text-orange-500', bg: 'bg-orange-500/10 border-orange-500/30', div: 'Division 1' };
    if (score >= 2000) return { stars: '5★', title: '5-Star (Candidate Master)', color: 'text-amber-600 dark:text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/30', div: 'Division 1' };
    if (score >= 1800) return { stars: '4★', title: '4-Star (Expert)', color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-500/10 border-purple-500/30', div: 'Division 2' };
    if (score >= 1600) return { stars: '3★', title: '3-Star (Specialist)', color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-500/10 border-blue-500/30', div: 'Division 3' };
    if (score >= 1400) return { stars: '2★', title: '2-Star (Pupil)', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/30', div: 'Division 3' };
    return { stars: '1★', title: '1-Star (Beginner)', color: 'text-slate-600 dark:text-zinc-400', bg: 'bg-slate-500/10 border-slate-500/30', div: 'Division 4' };
  };

  const starDetails = getStarDetails(rating);

  const handleStartPractice = () => {
    toast.success('Launching practice arena');
    navigate('/problems/p-1');
  };

  const handleRegisterContest = async () => {
    const nextState = !registeredContest;
    setRegisteredContest(nextState);
    if (nextState) {
      const res = await contestService.registerForContest('starters-142');
      toast.success(res.message || 'Registered! Pre-contest reminder sent to your email.');
    } else {
      toast.error('Unregistered from contest');
    }
  };

  const handleSendEmailReminder = async (contestName: string) => {
    const res = await contestService.sendPreContestReminder(contestName.toLowerCase().replace(/\s+/g, '-'));
    toast.success(`📧 Pre-contest email reminder sent for ${contestName}!`);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Hero User Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-50/90 via-purple-50/40 to-slate-50 border border-indigo-100/80 dark:bg-gradient-to-r dark:from-zinc-900 dark:via-zinc-900/95 dark:to-indigo-950/40 dark:border-zinc-800 p-6 shadow-sm dark:shadow-2xl">
        {/* Glow overlay */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          {/* User Info & Rating Star Badge */}
          <div className="flex items-start md:items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-indigo-500 text-white flex items-center justify-center font-black text-2xl uppercase shadow-md shadow-indigo-500/20 shrink-0">
                {user?.username ? user.username.charAt(0) : 'C'}
              </div>
              <span className={`absolute -bottom-2 -right-2 px-2 py-0.5 rounded text-[10px] font-black font-mono border ${starDetails.bg} ${starDetails.color}`}>
                {starDetails.stars}
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-extrabold text-slate-900 dark:text-zinc-100 tracking-tight">
                  {user?.username || 'Competitive Coder'}
                </h1>
                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${starDetails.bg} ${starDetails.color}`}>
                  {starDetails.stars} {starDetails.title}
                </span>
                <span className="px-2 py-0.5 bg-white/80 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 rounded text-[10px] font-mono font-medium border border-slate-200 dark:border-zinc-700 shadow-xs">
                  {starDetails.div}
                </span>
              </div>

              <div className="flex items-center gap-4 mt-2 text-xs text-slate-600 dark:text-zinc-400 flex-wrap">
                <span className="flex items-center gap-1 font-mono">
                  <Trophy className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" /> Global Rank: <strong className="text-slate-900 dark:text-zinc-200 font-bold">#{user?.globalRank || 128}</strong>
                </span>
                <span className="text-slate-300 dark:text-zinc-700">•</span>
                <span className="flex items-center gap-1 font-mono">
                  <Shield className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" /> Country Rank (🇮🇳): <strong className="text-slate-900 dark:text-zinc-200 font-bold">#14</strong>
                </span>
                <span className="text-slate-300 dark:text-zinc-700">•</span>
                <span className="flex items-center gap-1 font-mono">
                  <Flame className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400" /> Streak: <strong className="text-slate-900 dark:text-zinc-200 font-bold">14 Days</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Quick Action Buttons */}
          <div className="flex items-center gap-3 shrink-0 flex-wrap sm:flex-nowrap">
            <Button
              variant="primary"
              onClick={() => setIsCertModalOpen(true)}
              icon={<Award className="w-4 h-4 text-amber-300" />}
              className="shadow-lg shadow-indigo-600/20"
            >
              Share Rank Certificate
            </Button>
            <Button
              variant="secondary"
              onClick={handleStartPractice}
              icon={<Zap className="w-4 h-4 text-amber-300 fill-amber-300" />}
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
        <div className="flex items-center gap-6 border-t border-zinc-200 dark:border-zinc-800/80 mt-6 pt-4 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-1 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'overview' ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400' : 'border-transparent hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" /> Overview
          </button>
          <button
            onClick={() => setActiveTab('contests')}
            className={`pb-1 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'contests' ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400' : 'border-transparent hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            <Trophy className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" /> Contests & Rating
          </button>
          <button
            onClick={() => setActiveTab('activity')}
            className={`pb-1 border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'activity' ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400' : 'border-transparent hover:text-zinc-900 dark:hover:text-zinc-200'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" /> Submissions & Heatmap
          </button>
        </div>
      </div>

      {/* Core Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
            <Star className="w-5 h-5 fill-purple-400/20" />
          </div>
          <div>
            <p className="text-[10px] font-mono uppercase text-zinc-500 dark:text-zinc-400 tracking-wider">Contest Rating</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-zinc-900 dark:text-zinc-100 font-mono">{rating}</span>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono">Max: <strong className="text-purple-600 dark:text-purple-400">1920</strong></span>
            </div>
          </div>
        </Card>

        <Card className="p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-mono uppercase text-zinc-500 dark:text-zinc-400 tracking-wider">Fully Solved</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-zinc-900 dark:text-zinc-100 font-mono">{user?.solvedCount || 142}</span>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-mono">Partially: 12</span>
            </div>
          </div>
        </Card>

        <Card className="p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-mono uppercase text-zinc-500 dark:text-zinc-400 tracking-wider">Global Rank</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-zinc-900 dark:text-zinc-100 font-mono">#{user?.globalRank || 128}</span>
              <span className="text-[11px] text-amber-600 dark:text-amber-400 font-mono">Top 2%</span>
            </div>
          </div>
        </Card>

        <Card className="p-4 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5 fill-rose-500/20" />
          </div>
          <div>
            <p className="text-[10px] font-mono uppercase text-zinc-500 dark:text-zinc-400 tracking-wider">Current Streak</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-zinc-900 dark:text-zinc-100 font-mono">14 Days</span>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400 font-mono">Max: 28</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Tab Content Render */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Featured Live Contest Banner */}
            <Card className="relative overflow-hidden p-5 bg-gradient-to-r from-indigo-500/10 via-white to-white dark:from-indigo-950/60 dark:via-zinc-900 dark:to-zinc-900 border-indigo-200 dark:border-indigo-500/30">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30 rounded text-[10px] font-extrabold uppercase animate-pulse">
                      Live Contest
                    </span>
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">Starters 142</span>
                  </div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                    Starters 142 (Rated for Div 1, Div 2, Div 3 & Div 4)
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" /> Starts in: <strong className="text-amber-600 dark:text-amber-400 font-mono">02h : 45m : 12s</strong> • Duration: 2 Hours
                  </p>
                </div>

                <div className="shrink-0">
                  <Button
                    variant={registeredContest ? 'secondary' : 'primary'}
                    onClick={handleRegisterContest}
                    icon={registeredContest ? <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400" /> : <Play className="w-4 h-4" />}
                  >
                    {registeredContest ? 'Registered ✓' : 'Register Now'}
                  </Button>
                </div>
              </div>
            </Card>

            {/* Practice by Difficulty Rating Buckets */}
            <Card className="p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Target className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Practice Rating Tracks
                </h3>
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">Target Rating: {rating + 100}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { range: '500 — 1000', label: 'Beginner Level', count: 48, total: 60, color: 'bg-emerald-500', stars: '1★', text: 'text-emerald-600 dark:text-emerald-400' },
                  { range: '1000 — 1400', label: 'Basic Data Structures', count: 52, total: 70, color: 'bg-blue-500', stars: '2★', text: 'text-blue-600 dark:text-blue-400' },
                  { range: '1400 — 1800', label: 'Intermediate Algorithms', count: 32, total: 50, color: 'bg-purple-500', stars: '3★ / 4★', text: 'text-purple-600 dark:text-purple-400' },
                  { range: '1800+', label: 'Advanced Master Track', count: 10, total: 30, color: 'bg-yellow-500', stars: '5★+', text: 'text-yellow-600 dark:text-yellow-400' },
                ].map((track, i) => (
                  <div key={i} className="p-3.5 bg-zinc-50 dark:bg-zinc-950 rounded-lg border border-zinc-200 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className={`font-mono font-bold text-xs ${track.text}`}>{track.range}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-700">
                        {track.stars}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200">{track.label}</p>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400 font-mono">
                        <span>Progress</span>
                        <span>{track.count} / {track.total} Solved</span>
                      </div>
                      <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div className={`h-full ${track.color}`} style={{ width: `${(track.count / track.total) * 100}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Submission Activity Heatmap */}
            <SubmissionHeatmap submissions={submissionHistory} />

            {/* Language Usage Breakdown */}
            <LanguageUsageBreakdown submissions={submissionHistory} />

            {/* Recent Submissions Feed */}
            <Card className="p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
                <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Recent Submissions
                </h3>
                <Link to="/problems" className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 font-medium">
                  View Arena <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              <div className="space-y-2">
                {submissionHistory.slice(0, 5).map((sub, idx) => {
                  const isAC = sub.status === 'ACCEPTED' || sub.status?.includes('ACCEPTED');
                  return (
                    <div key={sub.id || idx} className="p-3 bg-zinc-50 dark:bg-zinc-950 rounded-lg border border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between text-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-extrabold px-1.5 py-0.5 bg-zinc-200 dark:bg-zinc-800 text-indigo-700 dark:text-indigo-300 rounded border border-zinc-300 dark:border-zinc-700">
                            P-{sub.problemId || 1}
                          </span>
                          <Link to={`/problems/${sub.problemId || 'p-1'}`} className="font-semibold text-zinc-800 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                            {sub.problemTitle || 'Problem Solution'}
                          </Link>
                        </div>
                        <p className="text-[11px] text-zinc-500 font-mono">
                          {sub.language || 'Java 17'} • {sub.executionTime || 15}ms • {sub.memoryUsed || 32}MB • {sub.submittedAt ? sub.submittedAt.split('T')[0] : 'Today'}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-zinc-700 dark:text-zinc-300">{isAC ? '100 pts' : '0 pts'}</span>
                        <span className={`font-mono px-2.5 py-1 rounded text-[10px] font-black border ${
                          isAC ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30' : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30'
                        }`}>
                          {isAC ? 'ACCEPTED (100%)' : 'WRONG ANSWER'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Contests List */}
            <Card className="p-5 space-y-4">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
                <Trophy className="w-4 h-4 text-amber-500 dark:text-amber-400" /> Upcoming Contests
              </h3>

              <div className="space-y-3">
                {[
                  { name: 'Starters 143', div: 'Div 1, 2, 3 & 4', time: 'Wed 8:00 PM IST', duration: '2 Hours', registered: false, participants: `${liveParticipantCount}` },
                  { name: 'Cook-Off July 2026', div: 'Div 1 & Div 2', time: 'Sun 9:30 PM IST', duration: '2.5 Hours', registered: false, participants: '1' },
                  { name: 'Long Challenge August', div: 'All Divisions', time: 'Aug 5, 8:00 PM IST', duration: '3 Days', registered: false, participants: '1' },
                ].map((contest, i) => (
                  <div key={i} className="p-3 bg-zinc-50 dark:bg-zinc-950 rounded-lg border border-zinc-200 dark:border-zinc-800/80 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-zinc-800 dark:text-zinc-200">{contest.name}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                        Rated
                      </span>
                    </div>
                    <div className="text-[11px] text-zinc-600 dark:text-zinc-400 space-y-0.5 font-mono">
                      <p>{contest.div}</p>
                      <p className="text-zinc-400 dark:text-zinc-500">{contest.time} ({contest.duration}) • <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{contest.participants} Enrolled</span></p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSendEmailReminder(contest.name)}
                      className="w-full py-1 text-xs font-semibold bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-indigo-600 dark:text-indigo-300 border border-zinc-300 dark:border-zinc-700 rounded transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" /> Send Email Reminder
                    </button>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Contest Rating History */}
            <Card className="p-5 space-y-4">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
                <TrendingUp className="w-4 h-4 text-purple-600 dark:text-purple-400" /> Rating History & Performance
              </h3>

              <div className="space-y-2.5">
                {[
                  { contest: 'Starters 141', rank: '#42', delta: '+68', rating: 1850, color: 'text-emerald-600 dark:text-emerald-400' },
                  { contest: 'Cook-Off 87', rank: '#112', delta: '+42', rating: 1782, color: 'text-emerald-600 dark:text-emerald-400' },
                  { contest: 'Starters 140', rank: '#304', delta: '-15', rating: 1740, color: 'text-rose-600 dark:text-rose-400' },
                  { contest: 'Starters 139', rank: '#88', delta: '+85', rating: 1755, color: 'text-emerald-600 dark:text-emerald-400' },
                ].map((c, i) => (
                  <div key={i} className="p-2.5 bg-zinc-50 dark:bg-zinc-950 rounded border border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between text-xs font-mono">
                    <div>
                      <p className="font-semibold text-zinc-800 dark:text-zinc-200">{c.contest}</p>
                      <p className="text-[10px] text-zinc-400 dark:text-zinc-500">Rank: {c.rank}</p>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${c.color}`}>{c.delta}</p>
                      <p className="text-[10px] text-zinc-500 dark:text-zinc-400">{c.rating}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Platform Division Badges */}
            <Card className="p-5 space-y-3">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
                <Award className="w-4 h-4 text-amber-500 dark:text-amber-400" /> Platform Badges
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 bg-zinc-50 dark:bg-zinc-950 rounded border border-zinc-200 dark:border-zinc-800 text-center space-y-1">
                  <span className="text-xl">🌟</span>
                  <p className="font-bold text-zinc-800 dark:text-zinc-200 text-[11px]">4-Star Coder</p>
                  <p className="text-[10px] text-zinc-500">Rating &ge; 1800</p>
                </div>
                <div className="p-2.5 bg-zinc-50 dark:bg-zinc-950 rounded border border-zinc-200 dark:border-zinc-800 text-center space-y-1">
                  <span className="text-xl">🔥</span>
                  <p className="font-bold text-zinc-800 dark:text-zinc-200 text-[11px]">14-Day Streak</p>
                  <p className="text-[10px] text-zinc-500">Daily Solver</p>
                </div>
              </div>

              <button
                onClick={() => setIsCertModalOpen(true)}
                className="w-full py-1.5 mt-1 text-xs font-semibold bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer font-mono"
              >
                <Award className="w-3.5 h-3.5" /> Claim Rank Certificate
              </button>
            </Card>
          </div>
        </div>
      )}

      {/* Contests & Rating Tab View */}
      {activeTab === 'contests' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Featured Live Contest Banner */}
            <Card className="relative overflow-hidden p-5 bg-gradient-to-r from-indigo-500/10 via-white to-white dark:from-indigo-950/60 dark:via-zinc-900 dark:to-zinc-900 border-indigo-200 dark:border-indigo-500/30">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/30 rounded text-[10px] font-extrabold uppercase animate-pulse">
                      Live Contest
                    </span>
                    <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">Starters 142</span>
                  </div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                    Starters 142 (Rated for Div 1, Div 2, Div 3 & Div 4)
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" /> Starts in: <strong className="text-amber-600 dark:text-amber-400 font-mono">02h : 45m : 12s</strong> • Duration: 2 Hours
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleSendEmailReminder('Starters 142')}
                    icon={<Mail className="w-3.5 h-3.5 text-indigo-400" />}
                  >
                    Email Alert
                  </Button>
                  <Button
                    variant={registeredContest ? 'secondary' : 'primary'}
                    onClick={handleRegisterContest}
                    icon={registeredContest ? <CheckCircle2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400" /> : <Play className="w-4 h-4" />}
                  >
                    {registeredContest ? 'Registered ✓' : 'Register Now'}
                  </Button>
                </div>
              </div>
            </Card>

            {/* Recent Contest Rating History */}
            <Card className="p-5 space-y-4">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
                <TrendingUp className="w-4 h-4 text-purple-600 dark:text-purple-400" /> Rating History & Contest Delta Graph
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { contest: 'Starters 141', rank: '#42', delta: '+68 Pts', rating: 1850, color: 'text-emerald-600 dark:text-emerald-400' },
                  { contest: 'Cook-Off 87', rank: '#112', delta: '+42 Pts', rating: 1782, color: 'text-emerald-600 dark:text-emerald-400' },
                  { contest: 'Starters 140', rank: '#304', delta: '-15 Pts', rating: 1740, color: 'text-rose-600 dark:text-rose-400' },
                  { contest: 'Starters 139', rank: '#88', delta: '+85 Pts', rating: 1755, color: 'text-emerald-600 dark:text-emerald-400' },
                ].map((c, i) => (
                  <div key={i} className="p-3 bg-zinc-50 dark:bg-zinc-950 rounded-lg border border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between text-xs font-mono">
                    <div>
                      <p className="font-bold text-zinc-900 dark:text-zinc-100">{c.contest}</p>
                      <p className="text-[10px] text-zinc-500">Official Rank: {c.rank}</p>
                    </div>
                    <div className="text-right">
                      <p className={`font-black ${c.color}`}>{c.delta}</p>
                      <p className="text-[10px] text-zinc-400">Score: {c.rating}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            {/* Upcoming Contests List */}
            <Card className="p-5 space-y-4">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
                <Trophy className="w-4 h-4 text-amber-500 dark:text-amber-400" /> Upcoming Rated Contests
              </h3>

              <div className="space-y-3">
                {[
                  { name: 'Starters 143', div: 'Div 1, 2, 3 & 4', time: 'Wed 8:00 PM IST', duration: '2 Hours', participants: '1,290' },
                  { name: 'Cook-Off July 2026', div: 'Div 1 & Div 2', time: 'Sun 9:30 PM IST', duration: '2.5 Hours', participants: '890' },
                  { name: 'Long Challenge August', div: 'All Divisions', time: 'Aug 5, 8:00 PM IST', duration: '3 Days', participants: '2,150' },
                ].map((contest, i) => (
                  <div key={i} className="p-3 bg-zinc-50 dark:bg-zinc-950 rounded-lg border border-zinc-200 dark:border-zinc-800/80 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-zinc-800 dark:text-zinc-200">{contest.name}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                        Rated
                      </span>
                    </div>
                    <div className="text-[11px] text-zinc-600 dark:text-zinc-400 space-y-0.5 font-mono">
                      <p>{contest.div}</p>
                      <p className="text-zinc-400 dark:text-zinc-500">{contest.time} ({contest.duration}) • <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{contest.participants} Enrolled</span></p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSendEmailReminder(contest.name)}
                      className="w-full py-1 text-xs font-semibold bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-indigo-600 dark:text-indigo-300 border border-zinc-300 dark:border-zinc-700 rounded transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" /> Send Email Reminder
                    </button>
                  </div>
                ))}
              </div>
            </Card>

            {/* Platform Division Badges */}
            <Card className="p-5 space-y-3">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
                <Award className="w-4 h-4 text-amber-500 dark:text-amber-400" /> Platform Badges
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 bg-zinc-50 dark:bg-zinc-950 rounded border border-zinc-200 dark:border-zinc-800 text-center space-y-1">
                  <span className="text-xl">🌟</span>
                  <p className="font-bold text-zinc-800 dark:text-zinc-200 text-[11px]">4-Star Coder</p>
                  <p className="text-[10px] text-zinc-500">Rating &ge; 1800</p>
                </div>
                <div className="p-2.5 bg-zinc-50 dark:bg-zinc-950 rounded border border-zinc-200 dark:border-zinc-800 text-center space-y-1">
                  <span className="text-xl">🔥</span>
                  <p className="font-bold text-zinc-800 dark:text-zinc-200 text-[11px]">14-Day Streak</p>
                  <p className="text-[10px] text-zinc-500">Daily Solver</p>
                </div>
              </div>

              <button
                onClick={() => setIsCertModalOpen(true)}
                className="w-full py-1.5 mt-1 text-xs font-semibold bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer font-mono"
              >
                <Award className="w-3.5 h-3.5" /> Claim Rank Certificate
              </button>
            </Card>
          </div>
        </div>
      )}

      {/* Submissions & Activity Heatmap Tab View */}
      {activeTab === 'activity' && (
        <div className="space-y-6">
          {/* Submission Activity Heatmap */}
          <SubmissionHeatmap submissions={submissionHistory} title="Comprehensive 365-Day Activity Heatmap" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 space-y-6">
              {/* Language Usage Breakdown */}
              <LanguageUsageBreakdown submissions={submissionHistory} />
            </div>

            <div className="lg:col-span-2 space-y-6">
              {/* Recent Submissions Feed */}
              <Card className="p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
                  <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400" /> Recent Submissions Activity
                  </h3>
                  <Link to="/problems" className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 font-medium">
                    View Arena <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

                <div className="space-y-2.5">
                  {submissionHistory.slice(0, 8).map((sub, idx) => {
                    const isAC = sub.status === 'ACCEPTED' || sub.status?.includes('ACCEPTED');
                    return (
                      <div key={sub.id || idx} className="p-3 bg-zinc-50 dark:bg-zinc-950 rounded-lg border border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between text-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] font-extrabold px-1.5 py-0.5 bg-zinc-200 dark:bg-zinc-800 text-indigo-700 dark:text-indigo-300 rounded border border-zinc-300 dark:border-zinc-700">
                              P-{sub.problemId || 1}
                            </span>
                            <Link to={`/problems/${sub.problemId || 'p-1'}`} className="font-semibold text-zinc-800 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                              {sub.problemTitle || 'Problem Solution'}
                            </Link>
                          </div>
                          <p className="text-[11px] text-zinc-500 font-mono">
                            {sub.language || 'Java 17'} • {sub.executionTime || 15}ms • {sub.memoryUsed || 32}MB • {sub.submittedAt ? sub.submittedAt.split('T')[0] : 'Today'}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono font-bold text-zinc-700 dark:text-zinc-300">{isAC ? '100 pts' : '0 pts'}</span>
                          <span className={`font-mono px-2.5 py-1 rounded text-[10px] font-black border ${
                            isAC ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30' : 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30'
                          }`}>
                            {isAC ? 'ACCEPTED (100%)' : 'WRONG ANSWER'}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>
          </div>
        </div>
      )}

      {/* Rank Certificate Modal */}
      <RankCertificateModal
        isOpen={isCertModalOpen}
        onClose={() => setIsCertModalOpen(false)}
        data={{
          username: user?.username || 'coder_alex',
          globalRank: user?.globalRank || 128,
          rating: user?.rating || 1850,
          solvedCount: user?.solvedCount || 142,
        }}
      />
    </div>
  );
};
