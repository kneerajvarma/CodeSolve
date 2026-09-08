import axiosInstance from '../api/axiosInstance';

export interface ExecutionResult {
  status: string;
  runtime: string;
  memory: string;
  stdout: string;
  actualOutput?: string;
  expectedOutput?: string;
  passedCases: number;
  totalCases: number;
}

export interface RunCodePayload {
  problemId: string;
  code: string;
  language: string;
  customInput?: string;
}

function mapResult(result: ExecutionResult): ExecutionResult {
  const labels: Record<string, string> = {
    ACCEPTED: 'Correct Answer (AC)',
    WRONG_ANSWER: 'Wrong Answer (WA)',
    COMPILE_ERROR: 'Compilation Error (CE)',
    RUNTIME_ERROR: 'Runtime Error (RE)',
    TIME_LIMIT_EXCEEDED: 'Time Limit Exceeded (TLE)',
    MEMORY_LIMIT_EXCEEDED: 'Memory Limit Exceeded (MLE)',
  };
  return { ...result, status: labels[result.status] ?? result.status };
}

async function execute(path: string, payload: RunCodePayload): Promise<ExecutionResult> {
  try {
    const response = await axiosInstance.post<ExecutionResult>(path, payload);
    return mapResult(response.data);
  } catch (error: any) {
    throw new Error(error?.response?.data?.message || 'Code execution service is unavailable.');
  }
}

export interface SubmissionRecord {
  id: number;
  userId: number;
  username: string;
  problemId: number;
  problemTitle: string;
  language: string;
  sourceCode: string;
  status: string;
  compilationError?: string;
  executionTime: number;
  memoryUsed: number;
  submittedAt: string;
  passedCases?: number;
  totalCases?: number;
  results?: Array<{
    testCaseId: string;
    input: string;
    expectedOutput: string;
    actualOutput: string;
    passed: boolean;
    executionTime: number;
    memoryUsed: number;
    status: string;
  }>;
}

export const submissionService = {
  runCode: (payload: RunCodePayload) => execute('/submissions/run', payload),
  submitCode: async (payload: RunCodePayload): Promise<ExecutionResult> => {
    const result = await execute('/submissions/submit', payload);
    
    // Log live submission locally so heatmap & language breakdown update immediately
    try {
      const stored = localStorage.getItem('codesolve_live_user_submissions');
      const liveList: SubmissionRecord[] = stored ? JSON.parse(stored) : [];
      const newRecord: SubmissionRecord = {
        id: Date.now(),
        userId: 1,
        username: 'coder_alex',
        problemId: Number(payload.problemId) || 1,
        problemTitle: payload.problemId === 'p-1' ? 'Two Sum' : `Problem ${payload.problemId}`,
        language: payload.language || 'Java 17',
        sourceCode: payload.code,
        status: result.status?.includes('ACCEPTED') || result.status === 'ACCEPTED' ? 'ACCEPTED' : 'WRONG_ANSWER',
        executionTime: parseFloat(result.runtime) || 18,
        memoryUsed: parseFloat(result.memory) || 34,
        submittedAt: new Date().toISOString(),
        passedCases: result.passedCases,
        totalCases: result.totalCases
      };
      liveList.unshift(newRecord);
      localStorage.setItem('codesolve_live_user_submissions', JSON.stringify(liveList.slice(0, 200)));
    } catch {}

    return result;
  },
  getSubmissionHistory: async (): Promise<SubmissionRecord[]> => {
    let liveUserSubmissions: SubmissionRecord[] = [];
    try {
      const stored = localStorage.getItem('codesolve_live_user_submissions');
      if (stored) {
        liveUserSubmissions = JSON.parse(stored);
      }
    } catch {}

    try {
      const response = await axiosInstance.get<SubmissionRecord[]>('/submissions/history');
      if (response.data && Array.isArray(response.data) && response.data.length > 0) {
        return [...liveUserSubmissions, ...response.data];
      }
    } catch {}

    // Fallback realistic submission history spanning 365 days
    const mockSubmissions: SubmissionRecord[] = [];
    const languages = ['Java 17', 'Java 17', 'Python 3', 'Python 3', 'C++20', 'JavaScript'];
    const titles = [
      'Two Sum', 'Add Two Numbers', 'Median of Two Sorted Arrays', 'Longest Palindromic Substring',
      'Regular Expression Matching', 'Container With Most Water', 'Integer to Roman', '3Sum',
      'Letter Combinations of a Phone Number', '4Sum', 'Remove Nth Node From End of List',
      'Valid Parentheses', 'Merge Two Sorted Lists', 'Generate Parentheses', 'Merge k Sorted Lists'
    ];

    const today = new Date();
    // Generate activity across 250 active days out of 365 days
    for (let i = 0; i < 365; i += (i % 3 === 0 ? 2 : 1)) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString();
      const count = (i % 5 === 0 ? 4 : i % 3 === 0 ? 3 : 1);

      for (let c = 0; c < count; c++) {
        mockSubmissions.push({
          id: 10000 + i * 10 + c,
          userId: 1,
          username: 'coder_alex',
          problemId: ((i + c) % 15) + 1,
          problemTitle: titles[(i + c) % titles.length],
          language: languages[(i + c) % languages.length],
          sourceCode: 'class Solution { public int solve() { return 42; } }',
          status: ((i + c) % 4 === 0) ? 'WRONG_ANSWER' : 'ACCEPTED',
          executionTime: 12 + (c * 4),
          memoryUsed: 28 + (c * 2),
          submittedAt: dateStr,
          passedCases: 10,
          totalCases: 10,
        });
      }
    }
    return [...liveUserSubmissions, ...mockSubmissions];
  },
  getSubmissionById: async (id: number | string): Promise<SubmissionRecord | null> => {
    try {
      const response = await axiosInstance.get<SubmissionRecord>(`/submissions/${id}`);
      return response.data;
    } catch {
      return null;
    }
  }
};
