import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Shield,
  PlusCircle,
  Users,
  Code2,
  Trash2,
  CheckCircle2,
  XCircle,
  Search,
  Eye,
  BarChart3,
  BookOpen,
  Award,
  Zap,
  Sparkles,
  RefreshCw,
  FileCode,
  Layers
} from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { problemService } from '../../services/problemService';
import { Problem } from '../../data/problemsData';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

interface UserProgress {
  id: string;
  username: string;
  email: string;
  role: 'ADMIN' | 'USER';
  solvedCount: number;
  totalAttempts: number;
  accuracy: string;
  globalRank: number;
  rating: number;
  lastActive: string;
  solvedProblems: string[];
}

const INITIAL_DEMO_USERS: UserProgress[] = [
  {
    id: 'usr-101',
    username: 'alex_coder',
    email: 'alex.coder@gmail.com',
    role: 'USER',
    solvedCount: 42,
    totalAttempts: 56,
    accuracy: '75.0%',
    globalRank: 128,
    rating: 1850,
    lastActive: '10 mins ago',
    solvedProblems: ['Two Sum', 'Valid Parentheses', 'Reverse Linked List', 'Climbing Stairs', 'Max Subarray']
  },
  {
    id: 'usr-102',
    username: 'sarah_dev',
    email: 'sarah.dev@gmail.com',
    role: 'USER',
    solvedCount: 89,
    totalAttempts: 98,
    accuracy: '90.8%',
    globalRank: 45,
    rating: 2100,
    lastActive: '2 hours ago',
    solvedProblems: ['Add Two Numbers', 'Binary Tree Level Order', 'Merge K Sorted Lists', 'LRU Cache']
  },
  {
    id: 'usr-103',
    username: 'michael_java',
    email: 'michael.java@gmail.com',
    role: 'USER',
    solvedCount: 15,
    totalAttempts: 28,
    accuracy: '53.5%',
    globalRank: 620,
    rating: 1450,
    lastActive: 'Yesterday',
    solvedProblems: ['Two Sum', 'Valid Parentheses']
  },
  {
    id: 'usr-104',
    username: 'priya_algo',
    email: 'priya.algo@gmail.com',
    role: 'USER',
    solvedCount: 110,
    totalAttempts: 118,
    accuracy: '93.2%',
    globalRank: 12,
    rating: 2350,
    lastActive: 'Just now',
    solvedProblems: ['Trapping Rain Water', 'Word Ladder II', 'N-Queens', 'Median of Two Sorted Arrays']
  }
];

export const AdminDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'progress' | 'add-problem' | 'manage-problems'>('progress');
  const [problems, setProblems] = useState<Problem[]>([]);
  const [userList, setUserList] = useState<UserProgress[]>(INITIAL_DEMO_USERS);
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [selectedUserForModal, setSelectedUserForModal] = useState<UserProgress | null>(null);

  // Form State for Adding New Problem
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState<'EASY' | 'MEDIUM' | 'HARD'>('EASY');
  const [category, setCategory] = useState('Arrays');
  const [acceptance, setAcceptance] = useState('50.0%');
  const [description, setDescription] = useState('');
  const [constraintInput, setConstraintInput] = useState('1 <= nums.length <= 10^4');
  const [sampleInput, setSampleInput] = useState('nums = [1, 2, 3], target = 5');
  const [sampleOutput, setSampleOutput] = useState('[1, 2]');
  const [sampleExplanation, setSampleExplanation] = useState('1 + 4 = 5 or target indices matched.');
  const [javaStarter, setJavaStarter] = useState('class Solution {\n    public int solve() {\n        return 0;\n    }\n}');
  const [pythonStarter, setPythonStarter] = useState('class Solution:\n    def solve(self) -> int:\n        return 0');
  const [cppStarter, setCppStarter] = useState('class Solution {\npublic:\n    int solve() {\n        return 0;\n    }\n};');
  const [jsStarter, setJsStarter] = useState('function solve() {\n    return 0;\n}');
  const [editorialApproach, setEditorialApproach] = useState('Utilize hash map / two-pointer approach for optimal O(N) runtime.');
  const [timeComplexity, setTimeComplexity] = useState('O(N)');
  const [spaceComplexity, setSpaceComplexity] = useState('O(1)');
  const [editorialCode, setEditorialCode] = useState('public int solve() { return 0; }');
  const [hint1, setHint1] = useState('Consider using a HashMap to store complements.');
  const [isSubmittingProblem, setIsSubmittingProblem] = useState(false);

  React.useEffect(() => {
    problemService.getProblems().then((data) => setProblems(data));
  }, []);

  const filteredUsers = userList.filter(
    (u) =>
      u.username.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearchQuery.toLowerCase())
  );

  const handleAddProblemSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) {
      toast.error('Please enter problem title and description');
      return;
    }

    setIsSubmittingProblem(true);
    try {
      const created = await problemService.addProblem({
        title,
        difficulty,
        category,
        acceptance,
        description,
        constraints: constraintInput.split('\n').filter((c) => c.trim()),
        examples: [
          {
            input: sampleInput,
            output: sampleOutput,
            explanation: sampleExplanation
          }
        ],
        starterCode: {
          java: javaStarter,
          python: pythonStarter,
          cpp: cppStarter,
          javascript: jsStarter
        },
        testCases: [
          {
            id: `tc-${Date.now()}-1`,
            input: sampleInput,
            expectedOutput: sampleOutput,
            isSample: true
          }
        ],
        editorial: {
          approach: editorialApproach,
          timeComplexity,
          spaceComplexity,
          code: editorialCode
        },
        hints: [hint1].filter((h) => h.trim())
      });

      const updatedList = await problemService.getProblems();
      setProblems(updatedList);
      toast.success(`Successfully added problem "${created.title}"!`);

      setTitle('');
      setDescription('');
      setActiveTab('manage-problems');
    } catch {
      toast.error('Failed to add problem');
    } finally {
      setIsSubmittingProblem(false);
    }
  };

  const handleDeleteProblem = async (id: string, problemTitle: string) => {
    if (window.confirm(`Are you sure you want to delete problem "${problemTitle}"?`)) {
      await problemService.deleteProblem(id);
      const updatedList = await problemService.getProblems();
      setProblems(updatedList);
      toast.success(`Deleted problem "${problemTitle}"`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-5 rounded-lg bg-zinc-900 border border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
              <Shield className="w-4 h-4" />
            </span>
            <h1 className="text-xl font-bold tracking-tight text-zinc-100">
              Administrator Control Center
            </h1>
          </div>
          <p className="text-xs text-zinc-400 mt-1">
            Logged in as <span className="text-indigo-400 font-semibold">{user?.username}</span> ({user?.email}). Manage problem catalog & track platform user progress.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={activeTab === 'progress' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('progress')}
            icon={<Users className="w-3.5 h-3.5" />}
          >
            Check User Progress
          </Button>
          <Button
            size="sm"
            variant={activeTab === 'add-problem' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('add-problem')}
            icon={<PlusCircle className="w-3.5 h-3.5" />}
          >
            Add New Problem
          </Button>
          <Button
            size="sm"
            variant={activeTab === 'manage-problems' ? 'primary' : 'outline'}
            onClick={() => setActiveTab('manage-problems')}
            icon={<Layers className="w-3.5 h-3.5" />}
          >
            Manage Problems ({problems.length})
          </Button>
        </div>
      </div>

      {/* Admin Stat Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-mono uppercase text-zinc-400">Registered Developers</p>
            <p className="text-xl font-bold text-zinc-100">{userList.length + 1}</p>
          </div>
          <div className="w-9 h-9 rounded bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
            <Users className="w-4 h-4" />
          </div>
        </Card>

        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-mono uppercase text-zinc-400">Active Problems</p>
            <p className="text-xl font-bold text-zinc-100">{problems.length}</p>
          </div>
          <div className="w-9 h-9 rounded bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
            <Code2 className="w-4 h-4" />
          </div>
        </Card>

        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-mono uppercase text-zinc-400">Avg Solve Accuracy</p>
            <p className="text-xl font-bold text-zinc-100">78.1%</p>
          </div>
          <div className="w-9 h-9 rounded bg-amber-500/10 text-amber-400 flex items-center justify-center">
            <BarChart3 className="w-4 h-4" />
          </div>
        </Card>

        <Card className="p-4 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-mono uppercase text-zinc-400">Online Judge Engine</p>
            <p className="text-xs font-semibold text-emerald-400 flex items-center gap-1 mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Operational
            </p>
          </div>
          <div className="w-9 h-9 rounded bg-rose-500/10 text-rose-400 flex items-center justify-center">
            <Zap className="w-4 h-4" />
          </div>
        </Card>
      </div>

      {/* TAB 1: CHECK USER PROGRESS */}
      {activeTab === 'progress' && (
        <Card className="p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-800 pb-3">
            <div>
              <h2 className="text-base font-bold text-zinc-100 flex items-center gap-2">
                <Users className="w-4 h-4 text-indigo-400" /> Platform Candidates & Progress Tracker
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Inspect candidate problem-solving speed, accuracy, rating, and solved challenge list.
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search candidates..."
                value={userSearchQuery}
                onChange={(e) => setUserSearchQuery(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded pl-8 pr-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-zinc-600"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 bg-zinc-950 text-zinc-400 font-mono">
                  <th className="py-2.5 px-3">Candidate</th>
                  <th className="py-2.5 px-3">Role</th>
                  <th className="py-2.5 px-3 text-center">Solved</th>
                  <th className="py-2.5 px-3 text-center">Accuracy</th>
                  <th className="py-2.5 px-3 text-center">Rating</th>
                  <th className="py-2.5 px-3">Last Activity</th>
                  <th className="py-2.5 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/60">
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-zinc-800/40 transition-colors">
                    <td className="py-3 px-3">
                      <div>
                        <p className="font-semibold text-zinc-200">{u.username}</p>
                        <p className="text-zinc-500 text-[11px]">{u.email}</p>
                      </div>
                    </td>
                    <td className="py-3 px-3 font-mono">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                        u.role === 'ADMIN' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'bg-zinc-800 text-zinc-300'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center font-mono font-bold text-emerald-400">
                      {u.solvedCount}
                    </td>
                    <td className="py-3 px-3 text-center font-mono text-zinc-300">
                      {u.accuracy}
                    </td>
                    <td className="py-3 px-3 text-center font-mono font-bold text-amber-400">
                      {u.rating}
                    </td>
                    <td className="py-3 px-3 text-zinc-400 font-mono text-[11px]">
                      {u.lastActive}
                    </td>
                    <td className="py-3 px-3 text-right">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedUserForModal(u)}
                        icon={<Eye className="w-3 h-3 text-indigo-400" />}
                      >
                        Check Progress
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* TAB 2: ADD NEW PROBLEM */}
      {activeTab === 'add-problem' && (
        <Card className="p-5 space-y-5">
          <div className="border-b border-zinc-800 pb-3">
            <h2 className="text-base font-bold text-zinc-100 flex items-center gap-2">
              <PlusCircle className="w-4 h-4 text-indigo-400" /> Add New Algorithm Problem
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Create a new coding challenge for developers on the platform. Added problems persist in the platform database.
            </p>
          </div>

          <form onSubmit={handleAddProblemSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-zinc-300 font-mono text-[11px] mb-1 font-semibold">Problem Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Longest Palindromic Substring"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-zinc-100 text-xs focus:outline-none focus:border-zinc-600"
                />
              </div>

              <div>
                <label className="block text-zinc-300 font-mono text-[11px] mb-1 font-semibold">Difficulty</label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as any)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-zinc-100 text-xs focus:outline-none focus:border-zinc-600"
                >
                  <option value="EASY">EASY</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HARD">HARD</option>
                </select>
              </div>

              <div>
                <label className="block text-zinc-300 font-mono text-[11px] mb-1 font-semibold">Category / Topic</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-zinc-100 text-xs focus:outline-none focus:border-zinc-600"
                >
                  <option value="Arrays">Arrays</option>
                  <option value="Strings">Strings</option>
                  <option value="Linked List">Linked List</option>
                  <option value="Stack & Queue">Stack & Queue</option>
                  <option value="Dynamic Programming">Dynamic Programming</option>
                  <option value="Trees">Trees</option>
                  <option value="Graphs">Graphs</option>
                  <option value="Sorting">Sorting</option>
                  <option value="Binary Search">Binary Search</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-zinc-300 font-mono text-[11px] mb-1 font-semibold">Problem Description *</label>
              <textarea
                required
                rows={3}
                placeholder="Describe problem statement, input requirements, and expected outputs..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2.5 text-zinc-100 text-xs focus:outline-none focus:border-zinc-600 resize-y"
              />
            </div>

            {/* Constraints & Sample Example */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-zinc-300 font-mono text-[11px] mb-1 font-semibold">Constraints (One per line)</label>
                <textarea
                  rows={3}
                  value={constraintInput}
                  onChange={(e) => setConstraintInput(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-zinc-100 font-mono text-xs focus:outline-none focus:border-zinc-600"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-zinc-300 font-mono text-[11px] font-semibold">Sample Testcase 1</label>
                <input
                  type="text"
                  placeholder="Input: nums = [1, 2, 3]"
                  value={sampleInput}
                  onChange={(e) => setSampleInput(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded p-1.5 text-zinc-100 font-mono text-xs"
                />
                <input
                  type="text"
                  placeholder="Expected Output: [1, 2]"
                  value={sampleOutput}
                  onChange={(e) => setSampleOutput(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded p-1.5 text-zinc-100 font-mono text-xs"
                />
              </div>
            </div>

            {/* Starter Code Templates */}
            <div>
              <label className="block text-zinc-300 font-mono text-[11px] mb-1 font-semibold">Starter Code (Java)</label>
              <textarea
                rows={3}
                value={javaStarter}
                onChange={(e) => setJavaStarter(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-indigo-300 font-mono text-xs focus:outline-none focus:border-zinc-600"
              />
            </div>

            {/* Editorial & Solution Hint */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-zinc-300 font-mono text-[11px] mb-1 font-semibold">Editorial Approach</label>
                <input
                  type="text"
                  value={editorialApproach}
                  onChange={(e) => setEditorialApproach(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-zinc-100 text-xs"
                />
              </div>
              <div>
                <label className="block text-zinc-300 font-mono text-[11px] mb-1 font-semibold">Time Complexity</label>
                <input
                  type="text"
                  value={timeComplexity}
                  onChange={(e) => setTimeComplexity(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-emerald-400 font-mono text-xs"
                />
              </div>
              <div>
                <label className="block text-zinc-300 font-mono text-[11px] mb-1 font-semibold">Space Complexity</label>
                <input
                  type="text"
                  value={spaceComplexity}
                  onChange={(e) => setSpaceComplexity(e.target.value)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded p-2 text-sky-400 font-mono text-xs"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full py-2.5"
              isLoading={isSubmittingProblem}
              icon={<PlusCircle className="w-4 h-4" />}
            >
              Publish Problem to Platform
            </Button>
          </form>
        </Card>
      )}

      {/* TAB 3: MANAGE PROBLEMS */}
      {activeTab === 'manage-problems' && (
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <div>
              <h2 className="text-base font-bold text-zinc-100 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-400" /> Platform Problem Catalog
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Total {problems.length} active problems available to users.
              </p>
            </div>

            <Button
              size="sm"
              variant="primary"
              onClick={() => setActiveTab('add-problem')}
              icon={<PlusCircle className="w-3.5 h-3.5" />}
            >
              Add New
            </Button>
          </div>

          <div className="space-y-2">
            {problems.map((p) => (
              <div key={p.id} className="p-3 bg-zinc-950 border border-zinc-800 rounded flex items-center justify-between gap-3 hover:border-zinc-700 transition-colors">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-zinc-100 text-xs">{p.title}</span>
                    <Badge variant={p.difficulty.toLowerCase() as any}>
                      {p.difficulty}
                    </Badge>
                    <span className="text-[10px] font-mono text-zinc-500 bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800">
                      {p.category}
                    </span>
                  </div>
                  <p className="text-zinc-400 text-[11px] line-clamp-1">{p.description}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link to={`/problems/${p.id}`}>
                    <Button size="sm" variant="outline" icon={<Code2 className="w-3 h-3 text-indigo-400" />}>
                      Solve
                    </Button>
                  </Link>
                  <button
                    onClick={() => handleDeleteProblem(p.id, p.title)}
                    className="p-1.5 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors cursor-pointer"
                    title="Delete Problem"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Progress Inspection Drawer/Modal */}
      {selectedUserForModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-lg p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold">
                  {selectedUserForModal.username[0].toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-zinc-100 text-sm">{selectedUserForModal.username}</h3>
                  <p className="text-zinc-500 text-[11px] font-mono">{selectedUserForModal.email}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedUserForModal(null)}
                className="text-zinc-500 hover:text-zinc-200 cursor-pointer text-xs"
              >
                ✕ Close
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs font-mono">
              <div className="p-2.5 bg-zinc-950 rounded border border-zinc-800">
                <p className="text-zinc-500 text-[10px]">Solved</p>
                <p className="font-bold text-emerald-400 text-base">{selectedUserForModal.solvedCount}</p>
              </div>
              <div className="p-2.5 bg-zinc-950 rounded border border-zinc-800">
                <p className="text-zinc-500 text-[10px]">Accuracy</p>
                <p className="font-bold text-amber-400 text-base">{selectedUserForModal.accuracy}</p>
              </div>
              <div className="p-2.5 bg-zinc-950 rounded border border-zinc-800">
                <p className="text-zinc-500 text-[10px]">Rating</p>
                <p className="font-bold text-indigo-400 text-base">{selectedUserForModal.rating}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-mono uppercase text-zinc-400 font-semibold">Mastered Problems</p>
              <div className="p-3 bg-zinc-950 rounded border border-zinc-800 flex flex-wrap gap-1.5">
                {selectedUserForModal.solvedProblems.map((sp, idx) => (
                  <span key={idx} className="text-[11px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> {sp}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 border-t border-zinc-800 flex justify-end">
              <Button size="sm" variant="secondary" onClick={() => setSelectedUserForModal(null)}>
                Done Inspecting
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
