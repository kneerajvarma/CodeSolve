import React, { useState, useEffect } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
  Code2,
  Terminal,
  Play,
  Sparkles,
  CheckCircle2,
  Swords,
  Trophy,
  Shield,
  Cpu,
  Zap,
  ChevronRight,
  ArrowRight,
  UserCheck,
  Star,
  Copy,
  ExternalLink,
  Lock,
  RefreshCw,
  FileCode,
  Flame,
  Activity,
  Award,
  HelpCircle,
  Check,
  Layers,
  Search,
  BookOpen,
  UserPlus,
  LogIn
} from 'lucide-react';
import toast from 'react-hot-toast';

interface SandboxSnippet {
  id: string;
  title: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  topic: string;
  code: Record<string, string>;
  defaultInput: string;
  expectedOutput: string;
  aiHint: string;
}

const SANDBOX_PROBLEMS: SandboxSnippet[] = [
  {
    id: 'p-twosum',
    title: 'Two Sum',
    difficulty: 'EASY',
    topic: 'Hash Table & Arrays',
    code: {
      python: `def twoSum(nums: list[int], target: int) -> list[int]:
    seen = {}
    for i, num in enumerate(nums):
        diff = target - num
        if diff in seen:
            return [seen[diff], i]
        seen[num] = i
    return []

# Test execution
print(twoSum([2, 7, 11, 15], 9))`,
      java: `import java.util.*;

public className Solution {
    public static int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            map.put(nums[i], i);
        }
        return new int[] {};
    }

    public static void main(String[] args) {
        System.out.println(Arrays.toString(twoSum(new int[]{2, 7, 11, 15}, 9)));
    }
}`,
      cpp: `#include <iostream>
#include <vector>
#include <unordered_map>

using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> map;
    for (int i = 0; i < nums.size(); i++) {
        int diff = target - nums[i];
        if (map.find(diff) != map.end()) {
            return {map[diff], i};
        }
        map[nums[i]] = i;
    }
    return {};
}

int main() {
    vector<int> nums = {2, 7, 11, 15};
    vector<int> res = twoSum(nums, 9);
    cout << "[" << res[0] << ", " << res[1] << "]" << endl;
    return 0;
}`,
      javascript: `function twoSum(nums, target) {
    const map = new Map();
    for (let i = 0; i < nums.length; i++) {
        const diff = target - nums[i];
        if (map.has(diff)) {
            return [map.get(diff), i];
        }
        map.set(nums[i], i);
    }
    return [];
}

console.log(twoSum([2, 7, 11, 15], 9));`
    },
    defaultInput: `nums = [2, 7, 11, 15], target = 9`,
    expectedOutput: `[0, 1]`,
    aiHint: `💡 **Optimal Approach**: Using a Hash Map reduces time complexity from O(N²) to O(N). Space Complexity: O(N).`
  },
  {
    id: 'p-validparentheses',
    title: 'Valid Parentheses',
    difficulty: 'EASY',
    topic: 'Stack & Strings',
    code: {
      python: `def isValid(s: str) -> bool:
    stack = []
    mapping = {")": "(", "}": "{", "]": "["}
    for char in s:
        if char in mapping:
            top = stack.pop() if stack else '#'
            if mapping[char] != top:
                return False
        else:
            stack.append(char)
    return not stack

print(isValid("()[]{}"))`,
      java: `import java.util.Stack;

public className Solution {
    public static boolean isValid(String s) {
        Stack<Character> stack = new Stack<>();
        for (char c : s.toCharArray()) {
            if (c == '(') stack.push(')');
            else if (c == '{') stack.push('}');
            else if (c == '[') stack.push(']');
            else if (stack.isEmpty() || stack.pop() != c) return false;
        }
        return stack.isEmpty();
    }

    public static void main(String[] args) {
        System.out.println(isValid("()[]{}"));
    }
}`,
      cpp: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(') st.push(')');
        else if (c == '{') st.push('}');
        else if (c == '[') st.push(']');
        else {
            if (st.empty() || st.top() != c) return false;
            st.pop();
        }
    }
    return st.empty();
}

int main() {
    cout << (isValid("()[]{}") ? "true" : "false") << endl;
    return 0;
}`,
      javascript: `function isValid(s) {
    const stack = [];
    const map = { ')': '(', '}': '{', ']': '[' };
    for (let char of s) {
        if (map[char]) {
            if (stack.pop() !== map[char]) return false;
        } else {
            stack.push(char);
        }
    }
    return stack.length === 0;
}

console.log(isValid("()[]{}"));`
    },
    defaultInput: `s = "()[]{}"`,
    expectedOutput: `true`,
    aiHint: `💡 **Stack Pattern**: Push closing brackets onto stack to check strict LIFO matching. Time: O(N), Space: O(N).`
  },
  {
    id: 'p-fibonacci',
    title: 'Fibonacci Dynamic Programming',
    difficulty: 'MEDIUM',
    topic: 'Dynamic Programming',
    code: {
      python: `def fib(n: int) -> int:
    if n <= 1:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b

print(fib(10))`,
      java: `public className Solution {
    public static int fib(int n) {
        if (n <= 1) return n;
        int a = 0, b = 1;
        for (int i = 2; i <= n; i++) {
            int temp = a + b;
            a = b;
            b = temp;
        }
        return b;
    }

    public static void main(String[] args) {
        System.out.println(fib(10));
    }
}`,
      cpp: `#include <iostream>
using namespace std;

int fib(int n) {
    if (n <= 1) return n;
    int a = 0, b = 1;
    for (int i = 2; i <= n; i++) {
        int next = a + b;
        a = b;
        b = next;
    }
    return b;
}

int main() {
    cout << fib(10) << endl;
    return 0;
}`,
      javascript: `function fib(n) {
    if (n <= 1) return n;
    let a = 0, b = 1;
    for (let i = 2; i <= n; i++) {
        const temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}

console.log(fib(10));`
    },
    defaultInput: `n = 10`,
    expectedOutput: `55`,
    aiHint: `💡 **Space Optimization**: Memory reduced from O(N) array to O(1) two-variable state iteration.`
  }
];

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  // Sandbox State
  const [selectedProblemId, setSelectedProblemId] = useState<string>('p-twosum');
  const [selectedLang, setSelectedLang] = useState<string>('python');
  const [currentProblem, setCurrentProblem] = useState<SandboxSnippet>(SANDBOX_PROBLEMS[0]);
  const [codeContent, setCodeContent] = useState<string>(SANDBOX_PROBLEMS[0].code.python);
  const [customInput, setCustomInput] = useState<string>(SANDBOX_PROBLEMS[0].defaultInput);
  
  // Execution Simulation State
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [executionResult, setExecutionResult] = useState<{
    status: string;
    runtime: string;
    memory: string;
    output: string;
    testCasesPassed: string;
    stderr?: string;
  } | null>(null);
  const [showAiHint, setShowAiHint] = useState<boolean>(false);

  // Showcase Tabs
  const [activeTab, setActiveTab] = useState<'sandbox' | 'contests' | 'ai' | 'cert'>('sandbox');

  // Certificate Search Demo State
  const [certInput, setCertInput] = useState<string>('CERT-2026-ALEX');
  const [certResult, setCertResult] = useState<string | null>(null);

  // Sync problem selection
  useEffect(() => {
    const p = SANDBOX_PROBLEMS.find((item) => item.id === selectedProblemId) || SANDBOX_PROBLEMS[0];
    setCurrentProblem(p);
    setCodeContent(p.code[selectedLang] || p.code.python);
    setCustomInput(p.defaultInput);
    setExecutionResult(null);
    setShowAiHint(false);
  }, [selectedProblemId]);

  // Sync language selection
  useEffect(() => {
    if (currentProblem.code[selectedLang]) {
      setCodeContent(currentProblem.code[selectedLang]);
      setExecutionResult(null);
    }
  }, [selectedLang]);

  const handleRunCode = () => {
    setIsRunning(true);
    setExecutionResult(null);

    setTimeout(() => {
      setIsRunning(false);
      setExecutionResult({
        status: 'ACCEPTED (100% AC)',
        runtime: `${Math.floor(Math.random() * 15) + 8} ms`,
        memory: `${(Math.random() * 2 + 13).toFixed(1)} MB`,
        output: currentProblem.expectedOutput,
        testCasesPassed: '5/5 Passed'
      });
      toast.success('Execution completed! All test cases passed.');
    }, 1100);
  };

  const handleVerifyCert = () => {
    if (!certInput.trim()) return;
    setCertResult(
      `✓ Verified Certificate #${certInput.toUpperCase()} | Owner: coder_alex | Issued: March 2026 | CodeSolve Algorithmic Mastery`
    );
    toast.success('Certificate verified successfully!');
  };

  return (
    <div className="space-y-16 py-4 animate-in fade-in duration-500 text-slate-900 dark:text-zinc-100">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-zinc-950 to-slate-950 border border-indigo-500/20 shadow-2xl p-8 sm:p-12 text-white">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono tracking-wide shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
            <span>Interactive Pre-Login UI & Code Execution Sandbox</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Master Algorithms.{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
              Conquer Live Contests.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            Experience lightning-fast Docker multi-language sandboxed code execution, AI-powered edge case analyzer, and competitive ranking before signing in.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <RouterLink
              to="/register"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white font-semibold text-sm shadow-lg shadow-indigo-500/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <UserPlus className="w-4 h-4" />
              <span>Create Free Account</span>
            </RouterLink>

            <RouterLink
              to="/login"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <LogIn className="w-4 h-4 text-indigo-400" />
              <span>Sign In</span>
            </RouterLink>

            <a
              href="#sandbox-demo"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-950/60 hover:bg-indigo-900/60 border border-indigo-500/30 text-indigo-200 font-semibold text-sm transition-all"
            >
              <Play className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
              <span>Try Live IDE Teaser</span>
            </a>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-zinc-800/80 text-left">
            <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/60">
              <p className="text-[11px] font-mono text-zinc-400 uppercase">Submissions</p>
              <p className="text-xl font-bold text-indigo-400 font-mono">150,000+</p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/60">
              <p className="text-[11px] font-mono text-zinc-400 uppercase">Execution Limit</p>
              <p className="text-xl font-bold text-violet-400 font-mono">512 MB / 5s</p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/60">
              <p className="text-[11px] font-mono text-zinc-400 uppercase">Supported Languages</p>
              <p className="text-xl font-bold text-cyan-400 font-mono">Py / Java / C++ / JS</p>
            </div>
            <div className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800/60">
              <p className="text-[11px] font-mono text-zinc-400 uppercase">Sandbox Security</p>
              <p className="text-xl font-bold text-emerald-400 font-mono">100% Docker Isolated</p>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE CODE IDE PLAYGROUND TEASER */}
      <section id="sandbox-demo" className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-zinc-800 pb-4">
          <div>
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-xs font-mono font-bold uppercase tracking-wider">
              <Terminal className="w-4 h-4" />
              <span>Interactive Pre-Login Playground</span>
            </div>
            <h2 className="text-2xl font-extrabold tracking-tight">Test Drive Code Execution</h2>
            <p className="text-slate-600 dark:text-zinc-400 text-xs mt-1">
              Select a problem and language below, edit the code snippet, and click <strong>Run Code Teaser</strong>.
            </p>
          </div>

          {/* Problem selector pills */}
          <div className="flex flex-wrap items-center gap-2">
            {SANDBOX_PROBLEMS.map((prob) => (
              <button
                key={prob.id}
                onClick={() => setSelectedProblemId(prob.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedProblemId === prob.id
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : 'bg-slate-100 hover:bg-slate-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-zinc-800'
                }`}
              >
                {prob.title}
              </button>
            ))}
          </div>
        </div>

        {/* Editor Box */}
        <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-slate-900 text-slate-100 shadow-xl overflow-hidden">
          {/* Editor Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-slate-950 border-b border-zinc-800 text-xs">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              </div>
              <span className="font-mono text-zinc-400 font-bold">{currentProblem.title}</span>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                  currentProblem.difficulty === 'EASY'
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                }`}
              >
                {currentProblem.difficulty}
              </span>
            </div>

            {/* Language Controls */}
            <div className="flex items-center gap-2">
              <select
                value={selectedLang}
                onChange={(e) => setSelectedLang(e.target.value)}
                className="bg-zinc-900 border border-zinc-700 rounded-md px-2.5 py-1 text-xs text-zinc-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 font-mono cursor-pointer"
              >
                <option value="python">Python 3.10</option>
                <option value="java">Java 17</option>
                <option value="cpp">C++ 20</option>
                <option value="javascript">JavaScript ES6</option>
              </select>

              <button
                onClick={() => setCodeContent(currentProblem.code[selectedLang] || '')}
                className="p-1 rounded text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
                title="Reset Code"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Main Code Editor & Input Split */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
            {/* Code TextArea */}
            <div className="lg:col-span-2 p-4 font-mono text-xs bg-slate-950/90 text-slate-200 border-r border-zinc-800 min-h-[260px]">
              <textarea
                value={codeContent}
                onChange={(e) => setCodeContent(e.target.value)}
                rows={13}
                className="w-full h-full bg-transparent border-0 focus:outline-none resize-none font-mono text-xs leading-relaxed text-indigo-200 selection:bg-indigo-600 selection:text-white"
                spellCheck={false}
              />
            </div>

            {/* Sidebar Controls & Input */}
            <div className="p-4 bg-zinc-900/90 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div>
                  <label className="text-[11px] font-mono text-zinc-400 uppercase font-semibold block mb-1">
                    Custom Test Case Input
                  </label>
                  <textarea
                    value={customInput}
                    onChange={(e) => setCustomInput(e.target.value)}
                    rows={3}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2 font-mono text-xs text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleRunCode}
                    disabled={isRunning}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all shadow-md shadow-emerald-600/20 disabled:opacity-50 cursor-pointer"
                  >
                    {isRunning ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Compiling...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Run Code Teaser</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setShowAiHint((prev) => !prev)}
                    className="p-2 rounded-lg bg-indigo-950 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-900 transition-colors cursor-pointer"
                    title="Toggle AI Mentor Hint"
                  >
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                  </button>
                </div>
              </div>

              {/* Execution Result Box */}
              {executionResult && (
                <div className="p-3 rounded-lg bg-zinc-950 border border-emerald-500/30 space-y-1.5 animate-in fade-in">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {executionResult.status}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-400">{executionResult.testCasesPassed}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-zinc-400 border-t border-zinc-800 pt-1.5">
                    <div>Runtime: <span className="text-zinc-200">{executionResult.runtime}</span></div>
                    <div>Memory: <span className="text-zinc-200">{executionResult.memory}</span></div>
                  </div>
                  <div className="pt-1">
                    <span className="text-[10px] font-mono text-zinc-500 block">Output:</span>
                    <pre className="font-mono text-xs text-indigo-300 bg-zinc-900 p-1.5 rounded mt-0.5">
                      {executionResult.output}
                    </pre>
                  </div>
                </div>
              )}

              {/* AI Hint Box */}
              {showAiHint && (
                <div className="p-3 rounded-lg bg-indigo-950/70 border border-indigo-500/30 text-indigo-200 text-xs space-y-1 animate-in fade-in">
                  <div className="font-bold flex items-center gap-1 text-indigo-300">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> AI Code Analysis
                  </div>
                  <p className="text-[11px] leading-relaxed font-sans">{currentProblem.aiHint}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE FEATURE SHOWCASE TABS */}
      <section className="space-y-6">
        <div className="text-center space-y-2 max-w-xl mx-auto">
          <span className="text-xs font-mono font-bold uppercase text-indigo-600 dark:text-indigo-400 tracking-wider">
            Platform Capability Tour
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Built for Serious Algorithmic Engineering</h2>
          <p className="text-slate-600 dark:text-zinc-400 text-xs">
            Explore key capabilities built right into CodeSolve.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center border-b border-slate-200 dark:border-zinc-800">
          <div className="flex gap-2 p-1 bg-slate-100 dark:bg-zinc-900 rounded-xl">
            <button
              onClick={() => setActiveTab('sandbox')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'sandbox'
                  ? 'bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>Execution Engine</span>
            </button>

            <button
              onClick={() => setActiveTab('contests')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'contests'
                  ? 'bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Swords className="w-4 h-4" />
              <span>Live Contests</span>
            </button>

            <button
              onClick={() => setActiveTab('ai')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'ai'
                  ? 'bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>AI Debugger</span>
            </button>

            <button
              onClick={() => setActiveTab('cert')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'cert'
                  ? 'bg-white dark:bg-zinc-800 text-indigo-600 dark:text-indigo-400 shadow-sm'
                  : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Certificates</span>
            </button>
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="p-6 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/60 shadow-lg">
          {activeTab === 'sandbox' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">Docker-Isolated Sandboxed Execution</h3>
                <p className="text-slate-600 dark:text-zinc-400 text-xs leading-relaxed">
                  Every submission runs inside an ephemeral, non-privileged Docker container isolated with cgroups and seccomp profiles to enforce 512MB RAM & 5s CPU limits.
                </p>
                <ul className="space-y-2 text-xs text-slate-700 dark:text-zinc-300 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Zero network access & strict process execution controls</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Captures exact compilation errors (COMPILE_ERROR) & stack traces</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Per-user submission rate limiter (Max 5 submissions / min)</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 text-indigo-300 font-mono text-xs space-y-2 border border-zinc-800 shadow-inner">
                <div className="text-zinc-500">// Docker Execution Runner Specification</div>
                <div><span className="text-violet-400">CONTAINER_LIMIT:</span> 512 MB</div>
                <div><span className="text-violet-400">TIMEOUT_CPU:</span> 5.0 seconds</div>
                <div><span className="text-violet-400">SECURITY_PROFILE:</span> SECCOMP_STRICT</div>
                <div><span className="text-emerald-400">SUPPORTED_RUNTIMES:</span> JDK 17, GCC 11, Py 3.10, Node 18</div>
              </div>
            </div>
          )}

          {activeTab === 'contests' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400 flex items-center justify-center font-bold">
                  <Swords className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">Live Algorithmic Battle Sprint</h3>
                <p className="text-slate-600 dark:text-zinc-400 text-xs leading-relaxed">
                  Compete in weekly rated programming rounds, climb global Elo ratings, and solve challenging problems against coders worldwide.
                </p>
                <div className="flex items-center gap-3">
                  <RouterLink
                    to="/contests"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    <span>View Upcoming Contests</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </RouterLink>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-950 to-zinc-950 border border-indigo-500/30 text-white space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold flex items-center gap-1 text-amber-400">
                    <Trophy className="w-4 h-4" /> Weekly Sprint #142
                  </span>
                  <span className="font-mono text-[10px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded">
                    STARTS IN 02h 45m
                  </span>
                </div>
                <p className="text-xs text-zinc-300">4 Algorithmic Problems • 90 Minutes Duration</p>
                <div className="p-2 rounded bg-zinc-900/80 border border-zinc-800 text-[11px] font-mono text-zinc-400">
                  Prize: +150 Elo Rating Boost & Verified Badge
                </div>
              </div>
            </div>
          )}

          {activeTab === 'ai' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center font-bold">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">AI Edge Case & Memory Analyzer</h3>
                <p className="text-slate-600 dark:text-zinc-400 text-xs leading-relaxed">
                  Never get stuck on cryptic Time Limit Exceeded (TLE) or Segment Faults. CodeSolve AI pinpoints exact logical off-by-one errors and suggests optimal data structures.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-zinc-950 text-xs font-mono space-y-2 border border-zinc-800">
                <div className="text-amber-400">⚠️ Detected Potential Bug: Line 14</div>
                <div className="text-zinc-400">IndexOutOfBounds risk when input array is empty []</div>
                <div className="p-2 rounded bg-indigo-950/80 text-indigo-200 text-[11px] border border-indigo-500/30 font-sans">
                  💡 <strong>Suggested Fix</strong>: Add guard condition <code className="font-mono text-cyan-300">if (!nums || nums.length === 0) return [];</code>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'cert' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold">Cryptographically Verified Certificates</h3>
                <p className="text-slate-600 dark:text-zinc-400 text-xs leading-relaxed">
                  Earn tamper-proof certificates upon reaching milestone ranks. Verify any certificate ID using our verification tool.
                </p>

                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={certInput}
                      onChange={(e) => setCertInput(e.target.value)}
                      placeholder="Enter Cert ID (e.g. CERT-2026-ALEX)"
                      className="flex-1 bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg px-3 py-1.5 text-xs text-slate-800 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                    <button
                      onClick={handleVerifyCert}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-lg transition-colors cursor-pointer"
                    >
                      Verify
                    </button>
                  </div>
                  {certResult && (
                    <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-mono">
                      {certResult}
                    </div>
                  )}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-gradient-to-tr from-zinc-950 via-slate-900 to-indigo-950 border border-amber-500/30 text-white space-y-3 shadow-xl">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-[10px] text-amber-400 font-bold uppercase tracking-widest">Official Certificate</span>
                  <Shield className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h4 className="font-extrabold text-base text-zinc-100">Master of Algorithms</h4>
                  <p className="text-xs text-zinc-400">Awarded to coder_alex</p>
                </div>
                <div className="pt-2 border-t border-zinc-800 flex justify-between items-center text-[10px] font-mono text-zinc-400">
                  <span>ID: CERT-2026-ALEX</span>
                  <span className="text-emerald-400">STATUS: VERIFIED</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* QUICK PROBLEM PREVIEW CAROUSEL */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight">Explore Featured Problems</h2>
            <p className="text-slate-600 dark:text-zinc-400 text-xs">
              Over 150+ challenges ranging from Easy array operations to Advanced Dynamic Programming.
            </p>
          </div>

          <RouterLink
            to="/problems"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            <span>View Full Problem Bank</span>
            <ChevronRight className="w-4 h-4" />
          </RouterLink>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 space-y-2 hover:border-indigo-500/50 transition-all shadow-sm">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900 dark:text-zinc-100">1. Two Sum</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                EASY
              </span>
            </div>
            <p className="text-slate-600 dark:text-zinc-400 text-xs line-clamp-2">
              Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.
            </p>
            <div className="flex items-center justify-between pt-2 text-[11px] font-mono text-slate-500 dark:text-zinc-500 border-t border-slate-100 dark:border-zinc-800">
              <span>Acceptance: 49.2%</span>
              <RouterLink to="/problems/1" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">
                Solve Problem →
              </RouterLink>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 space-y-2 hover:border-indigo-500/50 transition-all shadow-sm">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900 dark:text-zinc-100">2. Valid Parentheses</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                EASY
              </span>
            </div>
            <p className="text-slate-600 dark:text-zinc-400 text-xs line-clamp-2">
              Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.
            </p>
            <div className="flex items-center justify-between pt-2 text-[11px] font-mono text-slate-500 dark:text-zinc-500 border-t border-slate-100 dark:border-zinc-800">
              <span>Acceptance: 40.5%</span>
              <RouterLink to="/problems/2" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">
                Solve Problem →
              </RouterLink>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 space-y-2 hover:border-indigo-500/50 transition-all shadow-sm">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-900 dark:text-zinc-100">3. Merge K Sorted Lists</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
                HARD
              </span>
            </div>
            <p className="text-slate-600 dark:text-zinc-400 text-xs line-clamp-2">
              You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list.
            </p>
            <div className="flex items-center justify-between pt-2 text-[11px] font-mono text-slate-500 dark:text-zinc-500 border-t border-slate-100 dark:border-zinc-800">
              <span>Acceptance: 48.8%</span>
              <RouterLink to="/problems/3" className="text-indigo-600 dark:text-indigo-400 font-bold hover:underline">
                Solve Problem →
              </RouterLink>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CALL TO ACTION */}
      <section className="rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-violet-700 text-white p-8 sm:p-12 text-center space-y-6 shadow-xl">
        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">Ready to Boost Your Coding Skills?</h2>
        <p className="text-indigo-100 text-sm max-w-xl mx-auto leading-relaxed">
          Join thousands of developers solving problems, competing in contests, and advancing their software engineering careers.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <RouterLink
            to="/register"
            className="px-6 py-3 rounded-xl bg-white text-indigo-700 font-bold text-sm hover:bg-indigo-50 shadow-md transition-all cursor-pointer"
          >
            Create Account Now
          </RouterLink>
          <RouterLink
            to="/login"
            className="px-6 py-3 rounded-xl bg-indigo-900/60 border border-indigo-400/40 text-white font-bold text-sm hover:bg-indigo-900/80 transition-all cursor-pointer"
          >
            Log In
          </RouterLink>
        </div>
      </section>
    </div>
  );
};
