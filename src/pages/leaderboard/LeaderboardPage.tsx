import React from 'react';
import { Trophy, Medal, Search, Flame, Award } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';

export const LeaderboardPage: React.FC = () => {
  const leaders = [
    { rank: 1, name: 'sarah_algo', solved: 412, rating: 2840, lang: 'C++', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80' },
    { rank: 2, name: 'dev_guru', solved: 389, rating: 2710, lang: 'Java', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80' },
    { rank: 3, name: 'alex_coder', solved: 350, rating: 2590, lang: 'Python', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80' },
    { rank: 4, name: 'chen_bits', solved: 310, rating: 2420, lang: 'C++', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80' },
    { rank: 5, name: 'maria_js', solved: 295, rating: 2310, lang: 'JavaScript', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100 flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-400" />
            Global Leaderboard
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Top performers across speed, accuracy, and problem solving efficiency.
          </p>
        </div>
      </div>

      <div className="border border-zinc-800 rounded-xl overflow-hidden bg-zinc-900/80">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-950 text-xs font-mono text-zinc-400">
              <th className="py-3.5 px-4">Rank</th>
              <th className="py-3.5 px-4">User</th>
              <th className="py-3.5 px-4 text-center">Primary Language</th>
              <th className="py-3.5 px-4 text-center">Problems Solved</th>
              <th className="py-3.5 px-4 text-right">Rating</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/60">
            {leaders.map((u) => (
              <tr key={u.rank} className="hover:bg-zinc-800/40 transition-colors">
                <td className="py-3.5 px-4 font-mono font-bold">
                  {u.rank === 1 && <span className="text-amber-400">🥇 #1</span>}
                  {u.rank === 2 && <span className="text-zinc-300">🥈 #2</span>}
                  {u.rank === 3 && <span className="text-amber-600">🥉 #3</span>}
                  {u.rank > 3 && <span className="text-zinc-400">#{u.rank}</span>}
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-3">
                    <img src={u.avatar} alt={u.name} className="w-8 h-8 rounded-full object-cover ring-1 ring-zinc-700" />
                    <span className="font-semibold text-zinc-100">{u.name}</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-center font-mono text-xs text-zinc-400">{u.lang}</td>
                <td className="py-3.5 px-4 text-center font-mono font-bold text-emerald-400">{u.solved}</td>
                <td className="py-3.5 px-4 text-right font-mono font-bold text-indigo-400">{u.rating}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
