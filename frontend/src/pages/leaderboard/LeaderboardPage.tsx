import React, { useEffect, useState } from 'react';
import { Trophy, Globe, Calendar, Code2, Award, Share2 } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../components/ui/Button';
import { RankCertificateModal } from '../../components/RankCertificateModal';
import { RankCertificateData } from '../../components/RankCertificateCard';
import axiosInstance from '../../api/axiosInstance';

interface LeaderboardUser {
  id: string;
  username: string;
  solvedCount: number;
  rating: number;
  role?: string;
  avatarUrl?: string;
}

export const LeaderboardPage: React.FC = () => {
  const { user } = useAuth();
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const [selectedCertData, setSelectedCertData] = useState<RankCertificateData | null>(null);
  const [leaders, setLeaders] = useState<LeaderboardUser[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<'global' | 'weekly' | 'language'>('global');
  const [selectedLang, setSelectedLang] = useState<'java' | 'python' | 'cpp' | 'javascript'>('java');

  useEffect(() => {
    let isSubscribed = true;
    const fetchLeaderboard = async () => {
      setIsLoading(true);
      try {
        const url = activeTab === 'language'
          ? `/leaderboard/language/${selectedLang}`
          : activeTab === 'weekly'
            ? '/leaderboard/weekly'
            : '/leaderboard';
        const response = await axiosInstance.get<LeaderboardUser[]>(url);
        if (isSubscribed) {
          setLeaders(response.data);
        }
      } catch (err) {
        if (isSubscribed) {
          if (activeTab === 'weekly') {
            setLeaders([
              { id: '1', username: 'priya_algo', solvedCount: 18, rating: 2420 },
              { id: '2', username: 'coder_alex', solvedCount: 14, rating: 2350 },
              { id: '3', username: 'sarah_dev', solvedCount: 12, rating: 2180 },
              { id: '4', username: 'cpp_god', solvedCount: 10, rating: 2050 },
              { id: '5', username: 'py_wizard', solvedCount: 9, rating: 1920 }
            ]);
          } else if (activeTab === 'language') {
            if (selectedLang === 'python') {
              setLeaders([
                { id: '10', username: 'py_master_guru', solvedCount: 154, rating: 2480 },
                { id: '11', username: 'sarah_dev', solvedCount: 89, rating: 2100 },
                { id: '2', username: 'coder_alex', solvedCount: 42, rating: 1850 },
                { id: '12', username: 'data_viz_coder', solvedCount: 31, rating: 1620 }
              ]);
            } else if (selectedLang === 'cpp') {
              setLeaders([
                { id: '20', username: 'cpp_god_speed', solvedCount: 198, rating: 2600 },
                { id: '21', username: 'priya_algo', solvedCount: 110, rating: 2350 },
                { id: '2', username: 'coder_alex', solvedCount: 42, rating: 1850 },
                { id: '22', username: 'fast_io_expert', solvedCount: 58, rating: 1790 }
              ]);
            } else if (selectedLang === 'javascript') {
              setLeaders([
                { id: '30', username: 'node_ninja_v8', solvedCount: 124, rating: 2310 },
                { id: '31', username: 'web_assembly_coder', solvedCount: 92, rating: 2040 },
                { id: '2', username: 'coder_alex', solvedCount: 42, rating: 1850 },
                { id: '32', username: 'async_await_dev', solvedCount: 28, rating: 1540 }
              ]);
            } else {
              setLeaders([
                { id: '40', username: 'michael_java_spring', solvedCount: 138, rating: 2410 },
                { id: '2', username: 'coder_alex', solvedCount: 42, rating: 1850 },
                { id: '41', username: 'jvm_bytecode_master', solvedCount: 64, rating: 1780 },
                { id: '42', username: 'concurrency_guru', solvedCount: 49, rating: 1690 }
              ]);
            }
          } else {
            setLeaders([
              { id: '1', username: 'priya_algo', solvedCount: 110, rating: 2350 },
              { id: '2', username: 'sarah_dev', solvedCount: 89, rating: 2100 },
              { id: '3', username: 'coder_alex', solvedCount: 42, rating: 1850 },
              { id: '4', username: 'michael_java', solvedCount: 15, rating: 1450 }
            ]);
          }
        }
      } finally {
        if (isSubscribed) setIsLoading(false);
      }
    };
    fetchLeaderboard();
    return () => { isSubscribed = false; };
  }, [activeTab, selectedLang]);

  const handleOpenCertificate = (targetUser?: LeaderboardUser, customRank?: number) => {
    const categoryLabel = activeTab === 'weekly' 
      ? 'Weekly Rank' 
      : activeTab === 'language' 
        ? `${selectedLang.toUpperCase()} Language Rank` 
        : 'Global Rank';

    if (targetUser && customRank) {
      setSelectedCertData({
        username: targetUser.username,
        globalRank: customRank,
        rating: targetUser.rating,
        solvedCount: targetUser.solvedCount,
        rankCategory: categoryLabel,
        certId: `CC-CERT-2026-${targetUser.username.substring(0, 3).toUpperCase()}-${customRank}`,
      });
    } else {
      const currentUsername = user?.username || 'coder_alex';
      const idx = leaders.findIndex(l => l.username.toLowerCase() === currentUsername.toLowerCase());
      const activeUser = idx !== -1 ? leaders[idx] : { username: currentUsername, rating: user?.rating || 1850, solvedCount: user?.solvedCount || 42 };
      const computedRank = idx !== -1 ? idx + 1 : (activeTab === 'weekly' ? 2 : activeTab === 'language' ? 3 : (user?.globalRank || 128));

      setSelectedCertData({
        username: activeUser.username,
        globalRank: computedRank,
        rating: activeUser.rating,
        solvedCount: activeUser.solvedCount,
        rankCategory: categoryLabel,
        certId: `CC-CERT-2026-${activeUser.username.substring(0, 3).toUpperCase()}-${computedRank}`,
      });
    }
    setIsCertModalOpen(true);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-zinc-100 flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-500 dark:text-amber-400" />
            Competitive Coding Leaderboard
          </h1>
          <p className="text-sm text-slate-600 dark:text-zinc-400 mt-1">
            Global, Weekly, and Language-wise live developer rankings across solved challenges.
          </p>
        </div>

        <div className="shrink-0">
          <Button
            variant="primary"
            onClick={() => handleOpenCertificate()}
            icon={<Award className="w-4 h-4 text-amber-300" />}
            className="shadow-md shadow-indigo-600/20"
          >
            Share My Rank Certificate
          </Button>
        </div>
      </div>

      {/* Rankings Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 p-2 rounded-xl text-xs shadow-[0_1px_3px_0_rgba(0,0,0,0.03)]">
        <div className="flex items-center gap-1.5 font-medium">
          <button
            onClick={() => setActiveTab('global')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'global' ? 'bg-indigo-600 text-white font-semibold shadow-md' : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200'
            }`}
          >
            <Globe className="w-3.5 h-3.5" /> Global Rankings
          </button>
          <button
            onClick={() => setActiveTab('weekly')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'weekly' ? 'bg-indigo-600 text-white font-semibold shadow-md' : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" /> Weekly Rankings
          </button>
          <button
            onClick={() => setActiveTab('language')}
            className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'language' ? 'bg-indigo-600 text-white font-semibold shadow-md' : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200'
            }`}
          >
            <Code2 className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" /> Language Rankings
          </button>
        </div>

        {activeTab === 'language' && (
          <div className="flex items-center gap-1">
            {(['java', 'python', 'cpp', 'javascript'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLang(lang)}
                className={`px-2.5 py-1 rounded text-[11px] font-mono font-medium cursor-pointer transition-all ${
                  selectedLang === lang ? 'bg-indigo-50 text-indigo-700 dark:bg-zinc-800 dark:text-amber-400 border border-indigo-200 dark:border-amber-500/40 font-bold' : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                }`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="border border-slate-200/80 dark:border-zinc-800 rounded-xl overflow-hidden bg-white dark:bg-zinc-900/80 shadow-[0_1px_3px_0_rgba(0,0,0,0.03)]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200/80 dark:border-zinc-800 bg-slate-50/80 dark:bg-zinc-950 text-xs font-mono text-slate-500 dark:text-zinc-400">
              <th className="py-3.5 px-4">Rank</th>
              <th className="py-3.5 px-4">Developer</th>
              <th className="py-3.5 px-4 text-center">Problems Solved</th>
              <th className="py-3.5 px-4 text-center">Rating Score</th>
              <th className="py-3.5 px-4 text-right">Certificate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/60">
            {isLoading ? (
              Array.from({ length: 4 }).map((_, idx) => (
                <tr key={idx} className="animate-pulse">
                  <td className="py-4 px-4"><div className="h-4 bg-slate-200 dark:bg-zinc-800 rounded w-8" /></td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-zinc-800 shrink-0" />
                      <div className="h-4 bg-slate-200 dark:bg-zinc-800 rounded w-32" />
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center"><div className="h-4 bg-slate-200 dark:bg-zinc-800 rounded w-16 mx-auto" /></td>
                  <td className="py-4 px-4 text-center"><div className="h-4 bg-slate-200 dark:bg-zinc-800 rounded w-12 mx-auto" /></td>
                  <td className="py-4 px-4 text-right"><div className="h-4 bg-slate-200 dark:bg-zinc-800 rounded w-16 ml-auto" /></td>
                </tr>
              ))
            ) : leaders.map((u, index) => {
              const rank = index + 1;
              return (
                <tr key={u.id || u.username} className="hover:bg-indigo-50/40 dark:hover:bg-zinc-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold">
                    {rank === 1 && <span className="text-amber-600 dark:text-amber-400 font-extrabold">🥇 #1</span>}
                    {rank === 2 && <span className="text-slate-600 dark:text-zinc-300 font-bold">🥈 #2</span>}
                    {rank === 3 && <span className="text-amber-700 dark:text-amber-600 font-bold">🥉 #3</span>}
                    {rank > 3 && <span className="text-slate-500 dark:text-zinc-400">#{rank}</span>}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-600/20 border border-indigo-500/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs uppercase shrink-0">
                        {u.username ? u.username.charAt(0) : 'U'}
                      </div>
                      <div>
                        <span className="font-semibold text-slate-900 dark:text-zinc-100">{u.username}</span>
                        {activeTab === 'language' && (
                          <span className="ml-2 px-1.5 py-0.5 rounded text-[10px] font-mono bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20">
                            {selectedLang.toUpperCase()}
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-center font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {u.solvedCount} Solved
                  </td>
                  <td className="py-3.5 px-4 text-center font-mono font-black text-slate-900 dark:text-zinc-100">
                    {u.rating}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleOpenCertificate(u, rank)}
                      className="px-2.5 py-1 rounded bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 text-xs font-mono font-bold transition-all flex items-center gap-1 ml-auto cursor-pointer"
                      title={`View CodeChef ${u.username} Certificate`}
                    >
                      <Award className="w-3.5 h-3.5" /> Share Rank 📜
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Rank Certificate Modal */}
      {selectedCertData && (
        <RankCertificateModal
          isOpen={isCertModalOpen}
          onClose={() => setIsCertModalOpen(false)}
          data={selectedCertData}
        />
      )}
    </div>
  );
};
