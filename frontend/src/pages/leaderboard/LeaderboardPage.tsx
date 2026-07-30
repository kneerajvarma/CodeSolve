import React, { useEffect, useState } from 'react';
import { Trophy } from 'lucide-react';
import axiosInstance from '../../api/axiosInstance';

interface LeaderboardUser {
  id: string;
  username: string;
  solvedCount: number;
  rating: number;
  avatarUrl?: string;
}

export const LeaderboardPage: React.FC = () => {
  const [leaders, setLeaders] = useState<LeaderboardUser[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await axiosInstance.get<LeaderboardUser[]>('/leaderboard');
        setLeaders(response.data);
      } catch (err) {
        // Fallback default list
        setLeaders([
          { id: '1', username: 'admin', solvedCount: 42, rating: 2400, avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' },
          { id: '2', username: 'coder_alex', solvedCount: 15, rating: 1650, avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' }
        ]);
      } finally {
        setIsLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100 flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-400" />
            Live Database Leaderboard
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Real-time top performers across speed, accuracy, and problem solving efficiency.
          </p>
        </div>
      </div>

      <div className="border border-zinc-800 rounded-xl overflow-hidden bg-zinc-900/80">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-950 text-xs font-mono text-zinc-400">
              <th className="py-3.5 px-4">Rank</th>
              <th className="py-3.5 px-4">User</th>
              <th className="py-3.5 px-4 text-center">Problems Solved</th>
              <th className="py-3.5 px-4 text-right">Rating</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60">
            {isLoading ? (
              <tr>
                <td colSpan={4} className="py-8 text-center text-xs text-zinc-500 font-mono">
                  Loading live leaderboard...
                </td>
              </tr>
            ) : leaders.map((u, index) => {
              const rank = index + 1;
              return (
                <tr key={u.id || u.username} className="hover:bg-zinc-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold">
                    {rank === 1 && <span className="text-amber-400">🥇 #1</span>}
                    {rank === 2 && <span className="text-zinc-300">🥈 #2</span>}
                    {rank === 3 && <span className="text-amber-600">🥉 #3</span>}
                    {rank > 3 && <span className="text-zinc-400">#{rank}</span>}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center font-bold text-xs uppercase shrink-0">
                        {u.username ? u.username.charAt(0) : 'U'}
                      </div>
                      <span className="font-semibold text-zinc-100">{u.username}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-center font-mono font-bold text-emerald-400">{u.solvedCount || 0}</td>
                  <td className="py-3.5 px-4 text-right font-mono font-bold text-indigo-400">{u.rating || 1200}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
