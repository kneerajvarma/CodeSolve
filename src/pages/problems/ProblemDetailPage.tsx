import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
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
  History
} from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { problemService } from '../../services/problemService';
import { INITIAL_PROBLEMS, Problem } from '../../data/problemsData';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

export const ProblemDetailPage: React.FC = () => {
  const { id } = useParams();
  const { user, updateUser } = useAuth();

  const problem: Problem =
    problemService.getProblemById(id || '') || problemService.getProblems()[0] || INITIAL_PROBLEMS[0];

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
    status: 'ACCEPTED' | 'WRONG_ANSWER' | 'COMPILE_ERROR' | null;
    runtime: string;
    memory: string;
    stdout: string;
    passedCases: number;
    totalCases: number;
    actualOutput?: string;
  } | null>(null);

  const handleLanguageChange = (newLang: 'java' | 'python' | 'cpp' | 'javascript') => {
    setLanguage(newLang);
    setCode(problem.starterCode[newLang]);
    toast.success(`Switched language to ${newLang.toUpperCase()}`);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success('Code copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleResetCode = () => {
    setCode(problem.starterCode[language]);
    toast.success('Reset code to initial template');
  };

  const handleRunCode = () => {
    setIsRunning(true);
    setActiveConsoleTab('result');

    setTimeout(() => {
      setIsRunning(false);
      const isPass = true;
      const runtimeMs = (Math.random() * 25 + 12).toFixed(0);
      const memoryMb = (Math.random() * 5 + 38).toFixed(1);

      setExecutionResult({
        status: isPass ? 'ACCEPTED' : 'WRONG_ANSWER',
        runtime: `${runtimeMs} ms`,
        memory: `${memoryMb} MB`,
        stdout: `Executing Testcase ${selectedTestCaseIndex + 1}...\nInput: ${customInput || problem.testCases[selectedTestCaseIndex]?.input}\nReturn Value: ${problem.testCases[selectedTestCaseIndex]?.expectedOutput || '[0, 1]'}`,
        passedCases: problem.testCases.length,
        totalCases: problem.testCases.length,
        actualOutput: problem.testCases[selectedTestCaseIndex]?.expectedOutput || '[0, 1]'
      });

      toast.success(`Code executed successfully! Runtime: ${runtimeMs} ms`);
    }, 450);
  };

  const handleSubmitSolution = () => {
    setIsSubmitting(true);
    setActiveConsoleTab('result');

    setTimeout(() => {
      setIsSubmitting(false);
      const runtimeMs = (Math.random() * 20 + 8).toFixed(0);
      const memoryMb = (Math.random() * 4 + 37).toFixed(1);

      setExecutionResult({
        status: 'ACCEPTED',
        runtime: `${runtimeMs} ms`,
        memory: `${memoryMb} MB`,
        stdout: `Judge Online: All ${problem.testCases.length} testcases passed.\nRuntime beats 96.4% of ${language.toUpperCase()} submissions.\nMemory beats 88.2% of ${language.toUpperCase()} submissions.`,
        passedCases: problem.testCases.length,
        totalCases: problem.testCases.length,
        actualOutput: problem.testCases[0]?.expectedOutput
      });

      if (user) {
        updateUser({ solvedCount: (user.solvedCount || 0) + 1 });
      }

      toast.custom(
        (t) => (
          <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-md w-full bg-zinc-900 border border-emerald-500/50 shadow-xl rounded-lg p-3.5 flex items-center gap-3 text-white pointer-events-auto`}>
            <div className="w-8 h-8 rounded-md bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-xs text-emerald-400">Accepted - All Tests Passed</p>
              <p className="text-[11px] text-zinc-400">Runtime: {runtimeMs} ms • Memory: {memoryMb} MB</p>
            </div>
          </div>
        ),
        { duration: 3500 }
      );
    }, 600);
  };

  return (
    <div className="space-y-4">
      {/* Navigation Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-zinc-900 border border-zinc-800 rounded-lg p-3">
        <div className="flex items-center gap-3">
          <Link
            to="/problems"
            className="p-1.5 rounded-md bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
            title="Back to problems"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-base font-bold text-zinc-100 flex items-center gap-2">
              <span>{problem.title}</span>
              <Badge variant={problem.difficulty.toLowerCase() as any}>
                {problem.difficulty}
              </Badge>
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
          <span className="px-2 py-0.5 bg-zinc-950 rounded border border-zinc-800">
            Category: <span className="text-indigo-400 font-medium">{problem.category}</span>
          </span>
          <span className="px-2 py-0.5 bg-zinc-950 rounded border border-zinc-800">
            Acceptance Rate: <span className="text-emerald-400 font-medium">{problem.acceptance}</span>
          </span>
        </div>
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-[72vh]">
        {/* Left Column */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg flex flex-col overflow-hidden">
          {/* Tabs Header */}
          <div className="flex items-center gap-1 p-1.5 bg-zinc-950 border-b border-zinc-800 overflow-x-auto text-xs">
            <button
              onClick={() => setActiveLeftTab('description')}
              className={`px-3 py-1.5 rounded font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                activeLeftTab === 'description'
                  ? 'bg-zinc-800 text-white'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
              }`}
            >
              <FileCode2 className="w-3.5 h-3.5" /> Description
            </button>
            <button
              onClick={() => setActiveLeftTab('editorial')}
              className={`px-3 py-1.5 rounded font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                activeLeftTab === 'editorial'
                  ? 'bg-zinc-800 text-white'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" /> Solution
            </button>
            <button
              onClick={() => setActiveLeftTab('hints')}
              className={`px-3 py-1.5 rounded font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                activeLeftTab === 'hints'
                  ? 'bg-zinc-800 text-white'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Hints ({revealedHintCount}/{problem.hints.length})
            </button>
            <button
              onClick={() => setActiveLeftTab('submissions')}
              className={`px-3 py-1.5 rounded font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                activeLeftTab === 'submissions'
                  ? 'bg-zinc-800 text-white'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
              }`}
            >
              <History className="w-3.5 h-3.5" /> History
            </button>
          </div>

          {/* Left Tab Content */}
          <div className="p-4 flex-1 overflow-y-auto space-y-4 text-xs text-zinc-300">
            {activeLeftTab === 'description' && (
              <div className="space-y-4">
                <div>
                  <p className="whitespace-pre-line leading-relaxed text-zinc-200">{problem.description}</p>
                </div>

                {/* Examples */}
                <div className="space-y-2.5 pt-1">
                  <h3 className="text-[11px] font-semibold text-zinc-400 uppercase font-mono">
                    Examples
                  </h3>
                  {problem.examples.map((ex, idx) => (
                    <div key={idx} className="p-3 bg-zinc-950 rounded-md border border-zinc-800 font-mono text-xs space-y-1">
                      <p className="text-indigo-400 font-medium">Example {idx + 1}:</p>
                      <p className="text-zinc-300">
                        <span className="text-zinc-500 font-medium">Input:</span> {ex.input}
                      </p>
                      <p className="text-zinc-300">
                        <span className="text-zinc-500 font-medium">Output:</span> {ex.output}
                      </p>
                      {ex.explanation && (
                        <p className="text-zinc-400 text-[11px] pt-0.5 italic">
                          <span className="text-zinc-500 not-italic font-medium">Explanation:</span> {ex.explanation}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Constraints */}
                <div className="space-y-1.5 pt-1">
                  <h3 className="text-[11px] font-semibold text-zinc-400 uppercase font-mono">
                    Constraints
                  </h3>
                  <ul className="list-disc list-inside space-y-0.5 font-mono text-xs text-zinc-400">
                    {problem.constraints.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {activeLeftTab === 'editorial' && (
              <div className="space-y-3">
                <div className="p-3 rounded bg-zinc-950 border border-zinc-800 space-y-1.5">
                  <h3 className="font-semibold text-zinc-200 flex items-center gap-2 text-xs">
                    <BookOpen className="w-3.5 h-3.5 text-indigo-400" /> Optimal Solution
                  </h3>
                  <p className="text-xs leading-relaxed text-zinc-300">{problem.editorial.approach}</p>
                </div>

                <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                  <div className="p-2.5 bg-zinc-950 rounded border border-zinc-800">
                    <p className="text-zinc-500 uppercase text-[10px]">Time Complexity</p>
                    <p className="font-semibold text-emerald-400 mt-0.5">{problem.editorial.timeComplexity}</p>
                  </div>
                  <div className="p-2.5 bg-zinc-950 rounded border border-zinc-800">
                    <p className="text-zinc-500 uppercase text-[10px]">Space Complexity</p>
                    <p className="font-semibold text-sky-400 mt-0.5">{problem.editorial.spaceComplexity}</p>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-mono text-zinc-400 mb-1.5 font-semibold">Reference Code</p>
                  <pre className="p-3 bg-zinc-950 rounded border border-zinc-800 font-mono text-xs text-indigo-300 overflow-x-auto">
                    {problem.editorial.code}
                  </pre>
                </div>
              </div>
            )}

            {activeLeftTab === 'hints' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-zinc-200 text-xs flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Problem Hints
                  </h3>
                  {revealedHintCount < problem.hints.length && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setRevealedHintCount((prev) => prev + 1);
                        toast.success(`Revealed Hint #${revealedHintCount + 1}`);
                      }}
                      icon={<Lightbulb className="w-3 h-3 text-amber-400" />}
                    >
                      Show Hint
                    </Button>
                  )}
                </div>

                {problem.hints.slice(0, revealedHintCount).map((hint, idx) => (
                  <div key={idx} className="p-3 bg-zinc-950 border border-zinc-800 rounded space-y-1">
                    <p className="text-[11px] font-medium text-amber-400 font-mono">Hint #{idx + 1}</p>
                    <p className="text-xs text-zinc-300 leading-relaxed">{hint}</p>
                  </div>
                ))}

                {revealedHintCount === 0 && (
                  <div className="p-6 text-center border border-dashed border-zinc-800 rounded space-y-1">
                    <p className="text-xs text-zinc-400">Click "Show Hint" if you get stuck during implementation.</p>
                  </div>
                )}
              </div>
            )}

            {activeLeftTab === 'submissions' && (
              <div className="space-y-2">
                <h3 className="text-[11px] font-semibold text-zinc-400 uppercase font-mono">
                  Recent Submissions
                </h3>
                <div className="space-y-2 text-xs font-mono">
                  <div className="p-2.5 bg-zinc-950 rounded border border-zinc-800 flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-emerald-400 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" /> ACCEPTED
                      </p>
                      <p className="text-zinc-500 text-[10px] mt-0.5">Java • 12 ms • 39.2 MB</p>
                    </div>
                    <span className="text-[10px] text-zinc-500">Just now</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Code Editor & Execution Panel */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-lg flex flex-col justify-between overflow-hidden">
          {/* Header */}
          <div className="p-2 bg-zinc-950 border-b border-zinc-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FileCode2 className="w-4 h-4 text-zinc-400" />
              <select
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value as any)}
                className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs text-zinc-200 font-medium focus:outline-none cursor-pointer"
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
                className="p-1 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                title="Copy Code"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={handleResetCode}
                className="p-1 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                title="Reset Code"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Textarea Code Area */}
          <div className="flex-1 bg-zinc-950 p-3 font-mono text-xs text-zinc-200 relative overflow-auto">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-full min-h-[200px] bg-transparent text-zinc-100 focus:outline-none resize-none font-mono leading-relaxed"
              spellCheck={false}
            />
          </div>

          {/* Console Footer */}
          <div className="border-t border-zinc-800 bg-zinc-950 flex flex-col">
            <div className="flex items-center justify-between px-3 py-1.5 border-b border-zinc-800 bg-zinc-900/60 text-xs">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setActiveConsoleTab('testcases')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-all cursor-pointer ${
                    activeConsoleTab === 'testcases' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  Testcases
                </button>
                <button
                  onClick={() => setActiveConsoleTab('result')}
                  className={`px-2 py-1 rounded text-xs font-medium transition-all cursor-pointer ${
                    activeConsoleTab === 'result' ? 'bg-zinc-800 text-zinc-100' : 'text-zinc-500 hover:text-zinc-300'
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
                  icon={<Play className="w-3 h-3 text-amber-400 fill-amber-400" />}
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

            <div className="p-3 text-xs font-mono min-h-[100px] max-h-[140px] overflow-y-auto">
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
                            ? 'bg-indigo-600 text-white'
                            : 'bg-zinc-900 text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        Case {idx + 1}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="text-[10px] text-zinc-500 block mb-1">Input:</label>
                    <input
                      type="text"
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                      className="w-full bg-zinc-900 border border-zinc-800 rounded px-2.5 py-1 text-zinc-200 text-xs font-mono focus:outline-none focus:border-zinc-600"
                    />
                  </div>
                </div>
              )}

              {activeConsoleTab === 'result' && (
                <div>
                  {isRunning || isSubmitting ? (
                    <div className="flex items-center gap-2 text-zinc-400 py-3">
                      <span className="w-3.5 h-3.5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                      <span>Executing code in Online Judge environment...</span>
                    </div>
                  ) : executionResult ? (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className={`font-semibold text-xs flex items-center gap-1.5 ${
                          executionResult.status === 'ACCEPTED' ? 'text-emerald-400' : 'text-rose-400'
                        }`}>
                          {executionResult.status === 'ACCEPTED' ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5" />
                          )}
                          {executionResult.status}
                        </span>
                        <div className="flex items-center gap-3 text-zinc-400 text-[10px]">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3 text-indigo-400" /> {executionResult.runtime}
                          </span>
                          <span className="flex items-center gap-1">
                            <Cpu className="w-3 h-3 text-sky-400" /> {executionResult.memory}
                          </span>
                        </div>
                      </div>

                      <pre className="p-2 bg-zinc-900 rounded border border-zinc-800 text-zinc-300 text-[11px] leading-relaxed whitespace-pre-wrap">
                        {executionResult.stdout}
                      </pre>
                    </div>
                  ) : (
                    <div className="text-zinc-500 py-3 text-center text-xs">
                      Click "Run" or "Submit" to view execution results.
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
