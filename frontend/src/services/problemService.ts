import axiosInstance from '../api/axiosInstance';
import { INITIAL_PROBLEMS, Problem } from '../data/problemsData';

const PROBLEMS_KEY = 'codesolve_custom_problems';

interface BackendProblem {
  id: number | string;
  title: string;
  slug: string;
  description: string;
  difficulty: string;
  category: string;
  acceptance?: string;
  status?: string;
}

function mapBackendProblem(p: BackendProblem): Problem {
  const existing = INITIAL_PROBLEMS.find((x) => x.id === p.slug || x.id === String(p.id) || x.title.toLowerCase() === (p.title || '').toLowerCase());

  if (existing) {
    return {
      ...existing,
      id: String(p.slug || p.id),
      slug: p.slug,
      title: p.title,
      description: p.description || existing.description,
      difficulty: (p.difficulty || existing.difficulty).toUpperCase() as any,
      category: p.category || existing.category,
      acceptance: p.acceptance || existing.acceptance,
      status: (p.status || existing.status).toUpperCase() as any,
    };
  }

  return {
    id: String(p.slug || p.id),
    title: p.title,
    slug: p.slug,
    description: p.description || '',
    difficulty: (p.difficulty || 'EASY').toUpperCase() as any,
    category: p.category || 'General',
    acceptance: p.acceptance || '0.0%',
    status: (p.status || 'UNSOLVED').toUpperCase() as any,
    examples: [],
    constraints: [],
    starterCode: {
      java: 'public class Solution {\n    public static void main(String[] args) {\n        // Your code here\n    }\n}',
      python: 'def solution():\n    pass',
      cpp: '#include <iostream>\nusing namespace std;\n\nint main() {\n    return 0;\n}',
      javascript: 'function solution() {\n    return 0;\n}'
    },
    testCases: [],
    editorial: { approach: 'Standard algorithmic approach.', timeComplexity: 'O(N)', spaceComplexity: 'O(1)', code: '' },
    hints: ['Break down the problem statement into smaller steps.']
  };
}

export const problemService = {
  async getProblems(): Promise<Problem[]> {
    try {
      const response = await axiosInstance.get<BackendProblem[]>('/problems');
      if (Array.isArray(response.data) && response.data.length > 0) {
        const mapped = response.data.map(mapBackendProblem);
        return mapped;
      }
    } catch {
      // Fallback if offline
    }
    return this.getLocalProblems();
  },

  getLocalProblems(): Problem[] {
    const saved = localStorage.getItem(PROBLEMS_KEY);
    if (!saved) return INITIAL_PROBLEMS;
    try {
      const custom: Problem[] = JSON.parse(saved);
      const map = new Map<string, Problem>();
      INITIAL_PROBLEMS.forEach((p) => map.set(p.id, p));
      custom.forEach((p) => map.set(p.id, p));
      return Array.from(map.values());
    } catch {
      return INITIAL_PROBLEMS;
    }
  },

  async getProblemById(id: string): Promise<Problem | undefined> {
    try {
      const response = await axiosInstance.get<BackendProblem>(`/problems/${id}`);
      if (response.data) {
        return mapBackendProblem(response.data);
      }
    } catch {
      // Fallback
    }
    const problems = this.getLocalProblems();
    return problems.find((p) => p.id === id || p.slug === id);
  },

  async addProblem(newProblem: Omit<Problem, 'id' | 'status' | 'acceptance'> & { acceptance?: string }): Promise<Problem> {
    try {
      const payload = {
        problem: {
          title: newProblem.title,
          slug: newProblem.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
          description: newProblem.description,
          difficulty: newProblem.difficulty,
          category: newProblem.category,
          acceptance: newProblem.acceptance || '0.0%',
          status: 'UNSOLVED'
        },
        testCases: [
          { input: 'Sample Input', expectedOutput: 'Sample Output', isHidden: false }
        ]
      };
      const response = await axiosInstance.post<BackendProblem>('/admin/problems', payload);
      if (response.data) {
        return mapBackendProblem(response.data);
      }
    } catch {
      // Local fallback
    }

    const localList = this.getLocalProblems();
    const id = `p-${Date.now()}`;
    const problem: Problem = {
      ...newProblem,
      id,
      status: 'UNSOLVED',
      acceptance: newProblem.acceptance || '0.0%'
    };
    
    const saved = localStorage.getItem(PROBLEMS_KEY);
    let list: Problem[] = [];
    if (saved) {
      try { list = JSON.parse(saved); } catch { list = []; }
    }
    list.unshift(problem);
    localStorage.setItem(PROBLEMS_KEY, JSON.stringify(list));
    return problem;
  },

  async deleteProblem(id: string): Promise<void> {
    try {
      await axiosInstance.delete(`/admin/problems/${id}`);
    } catch {
      // Local fallback
    }
    const saved = localStorage.getItem(PROBLEMS_KEY);
    if (saved) {
      try {
        const list: Problem[] = JSON.parse(saved);
        const updated = list.filter((p) => p.id !== id && p.slug !== id);
        localStorage.setItem(PROBLEMS_KEY, JSON.stringify(updated));
      } catch {}
    }
  }
};
