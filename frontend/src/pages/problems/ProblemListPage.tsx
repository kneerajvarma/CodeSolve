import React, { useState, useMemo, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Code2, Search, CheckCircle2, ArrowUpRight, Zap, Star, RefreshCw } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { problemService } from '../../services/problemService';
import { INITIAL_PROBLEMS, Problem } from '../../data/problemsData';
import axiosInstance from '../../api/axiosInstance';
import toast from 'react-hot-toast';

export const ProblemListPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [problems, setProblems] = useState<Problem[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>(searchParams.get('search') || '');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set(['p-1']));

  useEffect(() => {
    const fetchProblems = async () => {
      const fetchedProblems = await problemService.getProblems();
      setProblems(fetchedProblems);
    };
    fetchProblems();
  }, []);

  // Filtered problem set
  const filteredProblems = useMemo(() => {
    return problems.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.difficulty.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesDifficulty =
        selectedDifficulty === 'ALL' || p.difficulty === selectedDifficulty;

      const matchesCategory =
        selectedCategory === 'ALL' || p.category === selectedCategory;

      return matchesSearch && matchesDifficulty && matchesCategory;
    });
  }, [problems, searchQuery, selectedDifficulty, selectedCategory]);

  const handlePickRandom = () => {
    if (problems.length === 0) return;
    const randomIndex = Math.floor(Math.random() * problems.length);
    const randomProblem = problems[randomIndex];
    toast.success(`Picked Random Challenge: ${randomProblem.title}`);
    navigate(`/problems/${randomProblem.id}`);
  };

  const toggleBookmark = (id: string, title: string) => {
    const currentlyBookmarked = bookmarkedIds.has(id);
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (currentlyBookmarked) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });

    if (currentlyBookmarked) {
      toast.success(`Removed "${title}" from bookmarks`);
    } else {
      toast.success(`Bookmarked "${title}"`);
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedDifficulty('ALL');
    setSelectedCategory('ALL');
    setSearchParams({});
    toast.success('Reset all filters');
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100 flex items-center gap-2">
            <Code2 className="w-6 h-6 text-indigo-400" />
            Problem Explorer
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Browse algorithm challenges, run code online, and submit solutions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            onClick={handlePickRandom}
            icon={<Zap className="w-4 h-4 text-amber-300 fill-amber-300" />}
          >
            Pick Random Problem
          </Button>
        </div>
      </div>

      {/* Filter and Search controls */}
      <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, tag, or category..."
            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg pl-10 pr-4 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-300 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
          >
            <option value="ALL">All Difficulties</option>
            <option value="EASY">Easy</option>
            <option value="MEDIUM">Medium</option>
            <option value="HARD">Hard</option>
          </select>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-zinc-950 border border-zinc-800 rounded-lg px-3 py-2 text-sm text-zinc-300 focus:outline-none focus:ring-1 focus:ring-indigo-500 cursor-pointer"
          >
            <option value="ALL">All Topics</option>
            <option value="Arrays">Arrays</option>
            <option value="Strings">Strings</option>
            <option value="Linked List">Linked List</option>
            <option value="Stack & Queue">Stack & Queue</option>
            <option value="Dynamic Programming">Dynamic Programming</option>
            <option value="Trees">Trees</option>
          </select>

          {(searchQuery || selectedDifficulty !== 'ALL' || selectedCategory !== 'ALL') && (
            <button
              onClick={resetFilters}
              className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors flex items-center gap-1 text-xs cursor-pointer"
              title="Reset Filters"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Problem list table */}
      <div className="border border-zinc-800 rounded-xl overflow-hidden bg-zinc-900/60 backdrop-blur-sm shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950 text-xs font-mono text-zinc-400">
                <th className="py-3 px-4 w-12 text-center">Fav</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4">Difficulty</th>
                <th className="py-3 px-4">Topic</th>
                <th className="py-3 px-4 text-right">Acceptance</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60">
              {filteredProblems.length > 0 ? (
                filteredProblems.map((p) => {
                  const isBookmarked = bookmarkedIds.has(p.id);
                  return (
                    <tr key={p.id} className="hover:bg-zinc-800/40 transition-colors group">
                      <td className="py-3.5 px-4 text-center">
                        <button
                          onClick={() => toggleBookmark(p.id, p.title)}
                          className="text-zinc-600 hover:text-amber-400 transition-colors cursor-pointer"
                        >
                          <Star className={`w-4 h-4 ${isBookmarked ? 'text-amber-400 fill-amber-400' : ''}`} />
                        </button>
                      </td>
                      <td className="py-3.5 px-4">
                        {p.status === 'SOLVED' ? (
                          <span title="Solved">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          </span>
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-zinc-700 inline-block" title="Unsolved" />
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-zinc-100">
                        <Link to={`/problems/${p.id}`} className="hover:text-indigo-400 transition-colors flex items-center gap-1.5">
                          {p.title}
                        </Link>
                      </td>
                      <td className="py-3.5 px-4">
                        <Badge variant={p.difficulty.toLowerCase() as any}>
                          {p.difficulty}
                        </Badge>
                      </td>
                      <td className="py-3.5 px-4 text-zinc-400 font-mono text-xs">{p.category}</td>
                      <td className="py-3.5 px-4 text-right font-mono text-zinc-300">{p.acceptance}</td>
                      <td className="py-3.5 px-4 text-right">
                        <Link
                          to={`/problems/${p.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 px-3 py-1.5 rounded-lg border border-indigo-500/20 transition-all"
                        >
                          Solve <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-zinc-500 text-sm">
                    No problems match the filter criteria. Try searching for something else or clearing filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
