import axiosInstance from '../api/axiosInstance';
import { INITIAL_PROBLEMS, Problem } from '../data/problemsData';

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

function mapProblem(source: BackendProblem): Problem {
  const template = INITIAL_PROBLEMS.find((problem) => problem.slug === source.slug || problem.title === source.title);
  return {
    ...(template ?? {
      examples: [], constraints: [], testCases: [], hints: [],
      starterCode: { java: '', python: '', cpp: '', javascript: '' },
      editorial: { approach: '', timeComplexity: '', spaceComplexity: '', code: '' },
    }),
    id: String(source.id),
    slug: source.slug,
    title: source.title,
    description: source.description,
    difficulty: source.difficulty.toUpperCase() as Problem['difficulty'],
    category: source.category,
    acceptance: source.acceptance ?? '0.0%',
    status: (source.status ?? 'UNSOLVED').toUpperCase() as Problem['status'],
  };
}

function toApiError(error: any, fallback: string): Error {
  return new Error(error?.response?.data?.message || fallback);
}

export const problemService = {
  async getProblems(): Promise<Problem[]> {
    try {
      const response = await axiosInstance.get<BackendProblem[]>('/problems');
      return response.data.map(mapProblem);
    } catch (error) {
      throw toApiError(error, 'Unable to load problems.');
    }
  },

  async getProblemById(id: string): Promise<Problem | undefined> {
    try {
      const response = await axiosInstance.get<BackendProblem>(`/problems/${encodeURIComponent(id)}`);
      return mapProblem(response.data);
    } catch (error: any) {
      if (error?.response?.status === 404) return undefined;
      throw toApiError(error, 'Unable to load this problem.');
    }
  },

  async addProblem(newProblem: Omit<Problem, 'id' | 'status' | 'acceptance'> & { acceptance?: string }): Promise<Problem> {
    try {
      const response = await axiosInstance.post<BackendProblem>('/admin/problems', {
        problem: {
          title: newProblem.title,
          slug: newProblem.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
          description: newProblem.description,
          difficulty: newProblem.difficulty,
          category: newProblem.category,
          acceptance: newProblem.acceptance ?? '0.0%',
          status: 'UNSOLVED',
        },
        testCases: newProblem.testCases.map((testCase) => ({
          input: testCase.input,
          expectedOutput: testCase.expectedOutput,
          isHidden: !testCase.isSample,
        })),
      });
      return mapProblem(response.data);
    } catch (error) {
      throw toApiError(error, 'Unable to create problem.');
    }
  },

  async updateProblem(id: string, updatedProblem: Omit<Problem, 'id' | 'status' | 'acceptance'> & { acceptance?: string }): Promise<Problem> {
    try {
      const response = await axiosInstance.put<BackendProblem>(`/admin/problems/${encodeURIComponent(id)}`, {
        problem: {
          id: !isNaN(Number(id)) ? Number(id) : undefined,
          title: updatedProblem.title,
          slug: updatedProblem.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
          description: updatedProblem.description,
          difficulty: updatedProblem.difficulty,
          category: updatedProblem.category,
          acceptance: updatedProblem.acceptance ?? '0.0%',
          status: 'UNSOLVED',
        },
        testCases: updatedProblem.testCases.map((testCase) => ({
          input: testCase.input,
          expectedOutput: testCase.expectedOutput,
          isHidden: !testCase.isSample,
        })),
      });
      return mapProblem(response.data);
    } catch (error) {
      throw toApiError(error, 'Unable to update problem.');
    }
  },

  async deleteProblem(id: string): Promise<void> {
    try {
      await axiosInstance.delete(`/admin/problems/${encodeURIComponent(id)}`);
    } catch (error) {
      throw toApiError(error, 'Unable to delete problem.');
    }
  },
};
