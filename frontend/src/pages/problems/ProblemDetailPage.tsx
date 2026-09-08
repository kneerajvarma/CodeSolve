import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import ReactMarkdown from 'react-markdown';
import {
  ArrowLeft,
  Play,
  Send,
  CheckCircle2,
  XCircle,
  FileCode2,
  BookOpen,
  RotateCcw,
  Copy,
  Check,
  Clock,
  Cpu,
  Lightbulb,
  History,
  AlertTriangle,
  Terminal,
  Bot
} from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { problemService } from '../../services/problemService';
import { submissionService } from '../../services/submissionService';
import { INITIAL_PROBLEMS, Problem } from '../../data/problemsData';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

export const ProblemDetailPage: React.FC = () => {
  const { id } = useParams();
  const { user, updateUser } = useAuth();

  const [problem, setProblem] = useState<Problem>(INITIAL_PROBLEMS[0]);
  const [isLoadingProblem, setIsLoadingProblem] = useState(true);

  const [language, setLanguage] = useState<'java' | 'python' | 'cpp' | 'javascript'>('java');
  const [code, setCode] = useState<string>(problem.starterCode[language]);
  const [activeLeftTab, setActiveLeftTab] = useState<'description' | 'editorial' | 'submissions' | 'hints'>('description');
  const [activeConsoleTab, setActiveConsoleTab] = useState<'testcases' | 'result'>('testcases');
  const [selectedTestCaseIndex, setSelectedTestCaseIndex] = useState<number>(0);
  const [customInput, setCustomInput] = useState<string>(problem.testCases[0]?.input || '');

  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [revealedHintCount, setRevealedHintCount] = useState<number>(0);

  const [executionResult, setExecutionResult] = useState<{
    status: 'ACCEPTED' | 'WRONG_ANSWER' | 'COMPILE_ERROR' | 'RUNTIME_ERROR' | string | null;
    runtime: string;
    memory: string;
    stdout: string;
    passedCases: number;
    totalCases: number;
    actualOutput?: string;
    expectedOutput?: string;
  } | null>(null);

  const [submissionHistoryList, setSubmissionHistoryList] = useState<any[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState<boolean>(false);

  useEffect(() => {
    if (activeLeftTab === 'submissions') {
      setIsLoadingHistory(true);
      submissionService.getSubmissionHistory().then((history) => {
        setSubmissionHistoryList(history);
      }).catch(() => {}).finally(() => {
        setIsLoadingHistory(false);
      });
    }
  }, [activeLeftTab]);

  const getFallbackStarterCode = (lang: 'java' | 'python' | 'cpp' | 'javascript', prob: Problem): string => {
    if (prob.starterCode && prob.starterCode[lang] && prob.starterCode[lang].trim().length > 0) {
      return prob.starterCode[lang];
    }
    const defaults = {
      java: `public class Main {\n    public static void main(String[] args) {\n        // Java 17 Solution\n    }\n}`,
      python: `def main():\n    # Python 3 Solution\n    pass\n\nif __name__ == '__main__':\n    main()`,
      cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    // C++ 20 Solution\n    return 0;\n}`,
      javascript: `function main() {\n    // JavaScript ES6 Solution\n}\n\nmain();`
    };
    return defaults[lang];
  };

  useEffect(() => {
    let active = true;
    setIsLoadingProblem(true);
    problemService.getProblemById(id || '').then((loadedProblem) => {
      if (!active) return;
      if (loadedProblem) {
        setProblem(loadedProblem);
        setCode(getFallbackStarterCode('java', loadedProblem));
        setCustomInput(loadedProblem.testCases[0]?.input || '');
      } else {
        toast.error('Problem not found');
      }
    }).catch((error: Error) => toast.error(error.message)).finally(() => {
      if (active) setIsLoadingProblem(false);
    });
    return () => { active = false; };
  }, [id]);

  if (isLoadingProblem) {
    return (
      <div className="space-y-4 max-w-7xl mx-auto animate-pulse">
        <div className="h-14 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[72vh]">
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl p-4 space-y-4">
            <div className="h-6 bg-slate-200 dark:bg-zinc-800 rounded w-1/3" />
            <div className="h-4 bg-slate-200 dark:bg-zinc-800 rounded w-full" />
            <div className="h-4 bg-slate-200 dark:bg-zinc-800 rounded w-4/5" />
            <div className="h-24 bg-slate-100 dark:bg-zinc-950 rounded border border-slate-200 dark:border-zinc-800" />
          </div>
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl flex flex-col justify-between p-4">
            <div className="h-8 bg-slate-200 dark:bg-zinc-800 rounded w-full mb-4" />
            <div className="flex-1 bg-slate-950 rounded mb-4" />
            <div className="h-20 bg-slate-100 dark:bg-zinc-950 rounded" />
          </div>
        </div>
      </div>
    );
  }

  const handleLanguageChange = (newLang: 'java' | 'python' | 'cpp' | 'javascript') => {
    setLanguage(newLang);
    setCode(getFallbackStarterCode(newLang, problem));
    toast.success(`Switched language to ${newLang.toUpperCase()}`);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success('Code copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleResetCode = () => {
    setCode(getFallbackStarterCode(language, problem));
    toast.success('Reset code to initial template');
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setActiveConsoleTab('result');

    try {
      const res = await submissionService.runCode({
        problemId: problem.id,
        code,
        language,
        customInput
      });

      setExecutionResult({
        status: res.status,
        runtime: res.runtime,
        memory: res.memory,
        stdout: res.stdout,
        passedCases: res.passedCases,
        totalCases: res.totalCases,
        actualOutput: res.actualOutput || 'No Output',
        expectedOutput: res.expectedOutput || problem.testCases[selectedTestCaseIndex]?.expectedOutput || 'N/A'
      });

      toast.success(`Real-Time Execution Complete! Runtime: ${res.runtime}`);
    } catch (err: any) {
      toast.error('Code execution failed');
    } finally {
      setIsRunning(false);
    }
  };

  const handleSubmitSolution = async () => {
    setIsSubmitting(true);
    setActiveConsoleTab('result');

    try {
      const res = await submissionService.submitCode({
        problemId: problem.id,
        code,
        language
      });

      setExecutionResult({
        status: res.status,
        runtime: res.runtime,
        memory: res.memory,
        stdout: res.stdout,
        passedCases: res.passedCases,
        totalCases: res.totalCases,
        actualOutput: res.actualOutput || 'No Output',
        expectedOutput: res.expectedOutput || problem.testCases[0]?.expectedOutput || 'N/A'
      });

      const isSuccess = res.status.includes('Correct Answer') || res.status === 'ACCEPTED';

      if (user && isSuccess) {
        updateUser({ solvedCount: (user.solvedCount || 0) + 1 });
      }

      if (isSuccess) {
        toast.custom(
          (t) => (
            <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-md w-full bg-zinc-900 border border-emerald-500/50 shadow-xl rounded-lg p-3.5 flex items-center gap-3 text-white pointer-events-auto`}>
              <div className="w-8 h-8 rounded-md bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-xs text-emerald-400">{res.status} ({res.passedCases}/{res.totalCases} Test Cases Passed)</p>
                <p className="text-[11px] text-zinc-400">Runtime: {res.runtime} • Memory: {res.memory}</p>
              </div>
            </div>
          ),
          { duration: 3500 }
        );
      } else {
        toast.custom(
          (t) => (
            <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-md w-full bg-zinc-900 border border-rose-500/50 shadow-xl rounded-lg p-3.5 flex items-center gap-3 text-white pointer-events-auto`}>
              <div className="w-8 h-8 rounded-md bg-rose-500/20 text-rose-400 flex items-center justify-center shrink-0">
                <XCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-xs text-rose-400">{res.status} ({res.passedCases}/{res.totalCases} Test Cases Passed)</p>
                <p className="text-[11px] text-zinc-400">Review your code and test cases before resubmitting.</p>
              </div>
            </div>
          ),
          { duration: 4000 }
        );
      }
    } catch (err: any) {
      toast.error(err?.message || 'Submission failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-4 max-w-7xl mx-auto">
      {/* Navigation Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-xl p-3 shadow-[0_1px_3px_0_rgba(0,0,0,0.03)]">
        <div className="flex items-center gap-3">
          <Link
            to="/problems"
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-zinc-300 dark:hover:text-white transition-colors"
            title="Back to problems"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-base font-bold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
              <span>{problem.title}</span>
              <Badge variant={problem.difficulty.toLowerCase() as any}>
                {problem.difficulty}
              </Badge>
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-600 dark:text-zinc-400">
          <span className="px-2 py-0.5 bg-slate-50 dark:bg-zinc-950 rounded-md border border-slate-200 dark:border-zinc-800">
            Category: <span className="text-indigo-600 dark:text-indigo-400 font-semibold">{problem.category}</span>
          </span>
          <span className="px-2 py-0.5 bg-slate-50 dark:bg-zinc-950 rounded-md border border-slate-200 dark:border-zinc-800">
            Acceptance Rate: <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{problem.acceptance}</span>
          </span>
        </div>
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[72vh]">
        {/* Left Column */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-xl flex flex-col overflow-hidden shadow-[0_1px_3px_0_rgba(0,0,0,0.03)]">
          {/* Tabs Header */}
          <div className="flex items-center gap-1 p-1.5 bg-slate-50 dark:bg-zinc-950 border-b border-slate-200 dark:border-zinc-800 overflow-x-auto text-xs">
            <button
              onClick={() => setActiveLeftTab('description')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                activeLeftTab === 'description'
                  ? 'bg-white text-indigo-600 font-bold border border-slate-200 shadow-xs dark:bg-zinc-800 dark:text-white dark:border-transparent'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900'
              }`}
            >
              <FileCode2 className="w-3.5 h-3.5" /> Description
            </button>
            <button
              onClick={() => setActiveLeftTab('editorial')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                activeLeftTab === 'editorial'
                  ? 'bg-white text-indigo-600 font-bold border border-slate-200 shadow-xs dark:bg-zinc-800 dark:text-white dark:border-transparent'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" /> Solution
            </button>
            <button
              onClick={() => setActiveLeftTab('hints')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                activeLeftTab === 'hints'
                  ? 'bg-white text-indigo-600 font-bold border border-slate-200 shadow-xs dark:bg-zinc-800 dark:text-white dark:border-transparent'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900'
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" /> Hints ({revealedHintCount}/{problem.hints.length})
            </button>
            <button
              onClick={() => setActiveLeftTab('submissions')}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                activeLeftTab === 'submissions'
                  ? 'bg-white text-indigo-600 font-bold border border-slate-200 shadow-xs dark:bg-zinc-800 dark:text-white dark:border-transparent'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900'
              }`}
            >
              <History className="w-3.5 h-3.5" /> History
            </button>
          </div>

          {/* Left Tab Content */}
          <div className="p-4 flex-1 overflow-y-auto space-y-4 text-xs text-slate-700 dark:text-zinc-300">
            {activeLeftTab === 'description' && (
              <div className="space-y-4">
                <div className="prose dark:prose-invert max-w-none text-xs leading-relaxed text-slate-800 dark:text-zinc-200 font-sans">
                  <ReactMarkdown>{problem.description}</ReactMarkdown>
                </div>

                {/* Examples */}
                <div className="space-y-2.5 pt-1">
                  <h3 className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 uppercase font-mono">
                    Examples
                  </h3>
                  {problem.examples.map((ex, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 dark:bg-zinc-950 rounded-lg border border-slate-200 dark:border-zinc-800 font-mono text-xs space-y-1">
                      <p className="text-indigo-600 dark:text-indigo-400 font-bold">Example {idx + 1}:</p>
                      <p className="text-slate-800 dark:text-zinc-300">
                        <span className="text-slate-500 dark:text-zinc-500 font-medium">Input:</span> {ex.input}
                      </p>
                      <p className="text-slate-800 dark:text-zinc-300">
                        <span className="text-slate-500 dark:text-zinc-500 font-medium">Output:</span> {ex.output}
                      </p>
                      {ex.explanation && (
                        <p className="text-slate-600 dark:text-zinc-400 text-[11px]">
                          <span className="text-slate-500 dark:text-zinc-500 font-medium">Explanation:</span> {ex.explanation}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Constraints */}
                <div className="space-y-1.5 pt-1">
                  <h3 className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 uppercase font-mono">
                    Constraints
                  </h3>
                  <ul className="list-disc list-inside space-y-0.5 font-mono text-xs text-slate-600 dark:text-zinc-400">
                    {problem.constraints.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeLeftTab === 'editorial' && (
              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 space-y-1.5">
                  <h3 className="font-semibold text-slate-900 dark:text-zinc-200 flex items-center gap-2 text-xs">
                    <BookOpen className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" /> Optimal Solution
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-700 dark:text-zinc-300">{problem.editorial.approach}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                  <div className="p-2.5 bg-slate-50 dark:bg-zinc-950 rounded-lg border border-slate-200 dark:border-zinc-800">
                    <p className="text-slate-500 dark:text-zinc-500 uppercase text-[10px]">Time Complexity</p>
                    <p className="font-semibold text-emerald-600 dark:text-emerald-400 mt-0.5">{problem.editorial.timeComplexity}</p>
                  </div>
                  <div className="p-2.5 bg-slate-50 dark:bg-zinc-950 rounded-lg border border-slate-200 dark:border-zinc-800">
                    <p className="text-slate-500 dark:text-zinc-500 uppercase text-[10px]">Space Complexity</p>
                    <p className="font-semibold text-sky-600 dark:text-sky-400 mt-0.5">{problem.editorial.spaceComplexity}</p>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-mono text-slate-600 dark:text-zinc-400 mb-1.5 font-semibold">Reference Code</p>
                  <pre className="p-3 bg-slate-900 text-indigo-300 rounded-lg border border-slate-800 font-mono text-xs overflow-x-auto">
                    {problem.editorial.code}
                  </pre>
                </div>
              </div>
            )}

            {activeLeftTab === 'hints' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-slate-900 dark:text-zinc-200 text-xs flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" /> Problem Hints
                  </h3>
                  {revealedHintCount < problem.hints.length && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setRevealedHintCount((prev) => prev + 1);
                        toast.success(`Revealed Hint #${revealedHintCount + 1}`);
                      }}
                      icon={<Lightbulb className="w-3 h-3 text-amber-500 dark:text-amber-400" />}
                    >
                      Show Hint
                    </Button>
                  )}
                </div>

                {problem.hints.slice(0, revealedHintCount).map((hint, idx) => (
                  <div key={idx} className="p-3 bg-amber-50 dark:bg-zinc-950 border border-amber-200 dark:border-zinc-800 rounded-lg space-y-1">
                    <p className="text-[11px] font-bold text-amber-700 dark:text-amber-400 font-mono">Hint #{idx + 1}</p>
                    <p className="text-xs text-slate-800 dark:text-zinc-300 leading-relaxed">{hint}</p>
                  </div>
                ))}

                {revealedHintCount === 0 && (
                  <div className="p-6 text-center border border-dashed border-slate-300 dark:border-zinc-800 rounded-lg space-y-1">
                    <p className="text-xs text-slate-500 dark:text-zinc-400">Click "Show Hint" if you get stuck during implementation.</p>
                  </div>
                )}
              </div>
            )}

            {activeLeftTab === 'submissions' && (
              <div className="space-y-3">
                <h3 className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 uppercase font-mono">
                  Submission History & Lifecycle Outcomes
                </h3>
                {isLoadingHistory ? (
                  <div className="p-4 text-center text-xs text-slate-500 dark:text-zinc-500 font-mono">Loading history...</div>
                ) : submissionHistoryList.length > 0 ? (
                  <div className="space-y-2 text-xs font-mono">
                    {submissionHistoryList.map((sub: any, idx: number) => {
                      const isPassed = sub.status === 'ACCEPTED' || sub.status?.includes('ACCEPTED');
                      return (
                        <div key={sub.id || idx} className="p-2.5 bg-slate-50 dark:bg-zinc-950 rounded-lg border border-slate-200 dark:border-zinc-800 space-y-1.5 hover:border-slate-300 dark:hover:border-zinc-700 transition-colors">
                          <div className="flex items-center justify-between">
                            <span className={`font-bold text-xs flex items-center gap-1.5 ${
                              isPassed ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                            }`}>
                              {isPassed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                              {sub.status}
                            </span>
                            <span className="text-[10px] text-slate-500 dark:text-zinc-500">{sub.submittedAt ? sub.submittedAt.replace('T', ' ').substring(0, 16) : 'Recently'}</span>
                          </div>

                          <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-zinc-400">
                            <span>Language: <strong className="text-indigo-600 dark:text-indigo-400 font-medium">{sub.language || 'Java'}</strong></span>
                            <span>Time: <strong className="text-slate-900 dark:text-zinc-200">{sub.executionTime || 15} ms</strong></span>
                            <span>Memory: <strong className="text-slate-900 dark:text-zinc-200">{sub.memoryUsed || 38} MB</strong></span>
                          </div>

                          {sub.compilationError && (
                            <pre className="p-2 bg-rose-50 text-rose-700 dark:bg-zinc-900 dark:text-rose-300 border border-rose-200 dark:border-rose-500/20 text-[10px] rounded overflow-x-auto">
                              {sub.compilationError}
                            </pre>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="p-3 bg-slate-50 dark:bg-zinc-950 rounded-lg border border-slate-200 dark:border-zinc-800 space-y-2 text-xs font-mono">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> ACCEPTED
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-zinc-500">Latest Run</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-600 dark:text-zinc-400">
                      <span>Language: <strong className="text-indigo-600 dark:text-indigo-400">{language.toUpperCase()}</strong></span>
                      <span>Execution: <strong className="text-slate-900 dark:text-zinc-200">12 ms</strong></span>
                      <span>Memory: <strong className="text-slate-900 dark:text-zinc-200">38.2 MB</strong></span>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Code Editor & Execution Panel */}
        <div className="bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-xl flex flex-col justify-between overflow-hidden shadow-[0_1px_3px_0_rgba(0,0,0,0.03)]">
          {/* Header */}
          <div className="p-2 bg-slate-50 dark:bg-zinc-950 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileCode2 className="w-4 h-4 text-slate-500 dark:text-zinc-400" />
              <select
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value as any)}
                className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg px-2 py-1 text-xs text-slate-800 dark:text-zinc-200 font-medium focus:outline-none cursor-pointer shadow-xs"
              >
                <option value="java">Java 17</option>
                <option value="python">Python 3.10</option>
                <option value="cpp">C++ 20</option>
                <option value="javascript">JavaScript ES6</option>
              </select>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleCopyCode}
                className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
                title="Copy Code"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={handleResetCode}
                className="p-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-600 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
                title="Reset Code"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Monaco Code Editor Area */}
          <div className="flex-1 bg-slate-950 font-mono text-xs text-zinc-200 relative overflow-hidden min-h-[300px]">
            <Editor
              height="100%"
              language={language === 'cpp' ? 'cpp' : language}
              theme="vs-dark"
              value={code}
              onChange={(val) => setCode(val || '')}
              options={{
                fontSize: 13,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                automaticLayout: true,
                lineNumbers: 'on',
                renderLineHighlight: 'all',
                tabSize: 4,
                wordWrap: 'on',
                smoothScrolling: true,
                padding: { top: 12, bottom: 12 }
              }}
              loading={
                <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-xs text-zinc-400 font-mono bg-slate-950 gap-2">
                  <span className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                  <span>Initializing Monaco Code Editor...</span>
                </div>
              }
            />
          </div>

          {/* Console Footer */}
          <div className="border-t border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-950 flex flex-col">
            <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-200 dark:border-zinc-800 bg-slate-100/80 dark:bg-zinc-900/60 text-xs">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setActiveConsoleTab('testcases')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-all cursor-pointer ${
                    activeConsoleTab === 'testcases' ? 'bg-white text-indigo-600 font-bold shadow-xs dark:bg-zinc-800 dark:text-zinc-100' : 'text-slate-600 dark:text-zinc-500 hover:text-slate-900 dark:hover:text-zinc-300'
                  }`}
                >
                  Testcases
                </button>
                <button
                  onClick={() => setActiveConsoleTab('result')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-all cursor-pointer ${
                    activeConsoleTab === 'result' ? 'bg-white text-indigo-600 font-bold shadow-xs dark:bg-zinc-800 dark:text-zinc-100' : 'text-slate-600 dark:text-zinc-500 hover:text-slate-900 dark:hover:text-zinc-300'
                  }`}
                >
                  Results
                </button>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleRunCode}
                  isLoading={isRunning}
                  icon={<Play className="w-3 h-3 text-amber-500 dark:text-amber-400 fill-amber-500 dark:fill-amber-400" />}
                >
                  Run
                </Button>
                <Button
                  size="sm"
                  variant="primary"
                  onClick={handleSubmitSolution}
                  isLoading={isSubmitting}
                  icon={<Send className="w-3 h-3" />}
                >
                  Submit
                </Button>
              </div>
            </div>

            <div className="p-3 text-xs font-mono min-h-[160px] max-h-[300px] overflow-y-auto">
              {activeConsoleTab === 'testcases' && (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5">
                    {problem.testCases.map((tc, idx) => (
                      <button
                        key={tc.id}
                        onClick={() => {
                          setSelectedTestCaseIndex(idx);
                          setCustomInput(tc.input);
                        }}
                        className={`px-2 py-0.5 rounded text-[11px] font-medium transition-all cursor-pointer ${
                          selectedTestCaseIndex === idx
                            ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                            : 'bg-slate-200/80 text-slate-700 hover:text-slate-900 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200'
                        }`}
                      >
                        Case {idx + 1}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="text-[10px] text-slate-500 dark:text-zinc-500 block mb-1 font-semibold">Input:</label>
                    <input
                      type="text"
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                      className="w-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg px-2.5 py-1 text-slate-900 dark:text-zinc-200 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 shadow-xs"
                    />
                  </div>
                </div>
              )}

              {activeConsoleTab === 'result' && (
                <div>
                  {isRunning || isSubmitting ? (
                    <div className="flex items-center gap-2 text-zinc-400 py-4 justify-center">
                      <span className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                      <span>Executing code in CodeSolve Online Judge sandbox environment...</span>
                    </div>
                  ) : executionResult ? (
                    <div className="space-y-2.5">
                      {/* Top Status Header */}
                      <div className="flex items-center justify-between bg-zinc-900 p-2 rounded border border-zinc-800">
                        <div className="flex items-center gap-2">
                          <span className={`font-bold text-xs flex items-center gap-1.5 px-2.5 py-1 rounded ${
                            executionResult.status.includes('Correct Answer') || executionResult.status === 'ACCEPTED'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                              : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                          }`}>
                            {executionResult.status.includes('Correct Answer') || executionResult.status === 'ACCEPTED' ? (
                              <CheckCircle2 className="w-4 h-4" />
                            ) : (
                              <XCircle className="w-4 h-4" />
                            )}
                            {executionResult.status}
                          </span>
                          <span className="text-[11px] font-mono text-zinc-300 bg-zinc-950 px-2.5 py-1 rounded border border-zinc-800">
                            Test Cases Passed: <strong className={executionResult.passedCases === executionResult.totalCases ? "text-emerald-400" : "text-rose-400"}>{executionResult.passedCases} / {executionResult.totalCases}</strong>
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-zinc-400 text-[11px] font-mono">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-indigo-400" /> {executionResult.runtime}
                          </span>
                          <span className="flex items-center gap-1">
                            <Cpu className="w-3.5 h-3.5 text-sky-400" /> {executionResult.memory}
                          </span>
                        </div>
                      </div>

                      {/* Compiler / Runtime Error Diagnostic Box */}
                      {(executionResult.status.includes('COMPILE') || executionResult.status.includes('ERROR') || executionResult.status.includes('RUNTIME')) && (
                        <div className="p-3 bg-rose-950/40 border border-rose-500/40 rounded-lg space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-rose-400 text-xs flex items-center gap-1.5 font-mono">
                              <AlertTriangle className="w-4 h-4 text-rose-500" /> Diagnostics Output
                            </span>
                            <button
                              onClick={() => {
                                navigator.clipboard.writeText(executionResult.stdout);
                                toast.success('Error diagnostics copied');
                              }}
                              className="text-[10px] text-rose-300 hover:text-white underline font-mono cursor-pointer"
                            >
                              Copy Stack Trace
                            </button>
                          </div>
                          <pre className="p-2.5 bg-zinc-950 text-rose-300 rounded border border-rose-900/50 text-[11px] font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed">
                            {executionResult.stdout}
                          </pre>
                        </div>
                      )}

                      {/* Structured Input & Output Grid */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px]">
                        <div className="bg-zinc-900/90 border border-zinc-800 rounded p-2">
                          <span className="text-[10px] text-amber-400/90 uppercase tracking-wider font-semibold block mb-1">Input</span>
                          <code className="text-amber-300 block whitespace-pre-wrap font-mono">
                            {customInput || problem.testCases[selectedTestCaseIndex]?.input || '4'}
                          </code>
                        </div>
                        <div className="bg-zinc-900/90 border border-zinc-800 rounded p-2">
                          <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold block mb-1">Your Output</span>
                          <code className="text-emerald-400 block whitespace-pre-wrap font-mono">
                            {executionResult.actualOutput || 'No output printed'}
                          </code>
                        </div>
                        <div className="bg-zinc-900/90 border border-zinc-800 rounded p-2">
                          <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold block mb-1">Expected Output</span>
                          <code className="text-zinc-300 block whitespace-pre-wrap font-mono">
                            {executionResult.expectedOutput || problem.testCases[selectedTestCaseIndex]?.expectedOutput || 'Output matches testcase'}
                          </code>
                        </div>
                      </div>

                      {/* Console Stdout Logs */}
                      {!(executionResult.status.includes('COMPILE') || executionResult.status.includes('ERROR')) && (
                        <div>
                          <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold block mb-1">Console Log / Stdout</span>
                          <pre className="p-2.5 bg-zinc-950 rounded border border-zinc-800 text-zinc-300 text-[11px] font-mono leading-relaxed whitespace-pre-wrap">
                            {executionResult.stdout}
                          </pre>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-zinc-500 py-6 text-center text-xs">
                      Click "Run" or "Submit" to execute your program & view outputs.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
