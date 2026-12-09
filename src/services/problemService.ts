import { INITIAL_PROBLEMS, Problem } from '../data/problemsData';

const PROBLEMS_KEY = 'codesolve_custom_problems';

export const problemService = {
  getProblems(): Problem[] {
    const saved = localStorage.getItem(PROBLEMS_KEY);
    if (!saved) {
      return INITIAL_PROBLEMS;
    }
    try {
      const custom: Problem[] = JSON.parse(saved);
      // Merge initial problems with custom, keeping unique IDs
      const map = new Map<string, Problem>();
      INITIAL_PROBLEMS.forEach((p) => map.set(p.id, p));
      custom.forEach((p) => map.set(p.id, p));
      return Array.from(map.values());
    } catch {
      return INITIAL_PROBLEMS;
    }
  },

  getProblemById(id: string): Problem | undefined {
    const problems = this.getProblems();
    return problems.find((p) => p.id === id);
  },

  addProblem(newProblem: Omit<Problem, 'id' | 'status' | 'acceptance'> & { acceptance?: string }): Problem {
    const problems = this.getProblems();
    const id = `p-${Date.now()}`;
    const problem: Problem = {
      ...newProblem,
      id,
      status: 'UNSOLVED',
      acceptance: newProblem.acceptance || '0.0%'
    };
    
    // Save to local storage
    const saved = localStorage.getItem(PROBLEMS_KEY);
    let list: Problem[] = [];
    if (saved) {
      try {
        list = JSON.parse(saved);
      } catch {
        list = [];
      }
    }
    list.unshift(problem);
    localStorage.setItem(PROBLEMS_KEY, JSON.stringify(list));
    return problem;
  },

  deleteProblem(id: string): void {
    const saved = localStorage.getItem(PROBLEMS_KEY);
    if (saved) {
      try {
        const list: Problem[] = JSON.parse(saved);
        const updated = list.filter((p) => p.id !== id);
        localStorage.setItem(PROBLEMS_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
    }
  }
};
