export interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  isSample: boolean;
}

export interface Problem {
  id: string;
  title: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  category: string;
  status: 'SOLVED' | 'ATTEMPTED' | 'UNSOLVED';
  acceptance: string;
  description: string;
  examples: Array<{
    input: string;
    output: string;
    explanation?: string;
  }>;
  constraints: string[];
  starterCode: {
    java: string;
    python: string;
    cpp: string;
    javascript: string;
  };
  testCases: TestCase[];
  editorial: {
    approach: string;
    timeComplexity: string;
    spaceComplexity: string;
    code: string;
  };
  hints: string[];
}

export const INITIAL_PROBLEMS: Problem[] = [
  {
    id: 'p-1',
    title: 'Two Sum',
    difficulty: 'EASY',
    category: 'Arrays',
    status: 'SOLVED',
    acceptance: '49.2%',
    description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.',
    examples: [
      {
        input: 'nums = [2, 7, 11, 15], target = 9',
        output: '[0, 1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].'
      },
      {
        input: 'nums = [3, 2, 4], target = 6',
        output: '[1, 2]',
        explanation: 'Because nums[1] + nums[2] == 6, we return [1, 2].'
      }
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.'
    ],
    starterCode: {
      java: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer, Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int complement = target - nums[i];\n            if (map.containsKey(complement)) {\n                return new int[] { map.get(complement), i };\n            }\n            map.put(nums[i], i);\n        }\n        return new int[] {};\n    }\n}`,
      python: `class Solution:\n    def twoSum(self, nums: list[int], target: int) -> list[int]:\n        seen = {}\n        for i, num in enumerate(nums):\n            complement = target - num\n            if complement in seen:\n                return [seen[complement], i]\n            seen[num] = i\n        return []`,
      cpp: `#include <vector>\n#include <unordered_map>\n\nclass Solution {\npublic:\n    std::vector<int> twoSum(std::vector<int>& nums, int target) {\n        std::unordered_map<int, int> map;\n        for (int i = 0; i < nums.size(); i++) {\n            int complement = target - nums[i];\n            if (map.find(complement) != map.end()) {\n                return {map[complement], i};\n            }\n            map[nums[i]] = i;\n        }\n        return {};\n    }\n};`,
      javascript: `function twoSum(nums, target) {\n    const map = new Map();\n    for (let i = 0; i < nums.length; i++) {\n        const complement = target - nums[i];\n        if (map.has(complement)) {\n            return [map.get(complement), i];\n        }\n        map.set(nums[i], i);\n    }\n    return [];\n}`
    },
    testCases: [
      { id: 'tc-1', input: 'nums = [2, 7, 11, 15], target = 9', expectedOutput: '[0, 1]', isSample: true },
      { id: 'tc-2', input: 'nums = [3, 2, 4], target = 6', expectedOutput: '[1, 2]', isSample: true },
      { id: 'tc-3', input: 'nums = [3, 3], target = 6', expectedOutput: '[0, 1]', isSample: false }
    ],
    editorial: {
      approach: 'Hash Map One-Pass Approach. While iterating through the array, check if the complement (target - current element) exists in the hash table. If it exists, return the current index and complement index immediately.',
      timeComplexity: 'O(N) - We traverse the list containing N elements only once. Each lookup in the hash table takes O(1) time.',
      spaceComplexity: 'O(N) - The extra space required depends on the number of items stored in the hash table, which stores at most N elements.',
      code: `public int[] twoSum(int[] nums, int target) {\n    Map<Integer, Integer> map = new HashMap<>();\n    for (int i = 0; i < nums.length; i++) {\n        if (map.containsKey(target - nums[i])) {\n            return new int[]{map.get(target - nums[i]), i};\n        }\n        map.put(nums[i], i);\n    }\n    return new int[0];\n}`
    },
    hints: [
      'Think about how you can check if target - nums[i] exists in constant O(1) time.',
      'A Hash Map can store the numbers you have seen so far along with their indices.',
      'Iterate through nums once. For each element, look up (target - element) in the map.'
    ]
  },
  {
    id: 'p-2',
    title: 'Add Two Numbers',
    difficulty: 'MEDIUM',
    category: 'Linked List',
    status: 'ATTEMPTED',
    acceptance: '40.1%',
    description: 'You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.',
    examples: [
      {
        input: 'l1 = [2, 4, 3], l2 = [5, 6, 4]',
        output: '[7, 0, 8]',
        explanation: '342 + 465 = 807.'
      }
    ],
    constraints: [
      'The number of nodes in each linked list is in the range [1, 100].',
      '0 <= Node.val <= 9',
      'It is guaranteed that the list represents a number that does not have leading zeros.'
    ],
    starterCode: {
      java: `class Solution {\n    public ListNode addTwoNumbers(ListNode l1, ListNode l2) {\n        ListNode dummy = new ListNode(0);\n        ListNode curr = dummy;\n        int carry = 0;\n        while (l1 != null || l2 != null || carry != 0) {\n            int x = (l1 != null) ? l1.val : 0;\n            int y = (l2 != null) ? l2.val : 0;\n            int sum = carry + x + y;\n            carry = sum / 10;\n            curr.next = new ListNode(sum % 10);\n            curr = curr.next;\n            if (l1 != null) l1 = l1.next;\n            if (l2 != null) l2 = l2.next;\n        }\n        return dummy.next;\n    }\n}`,
      python: `class Solution:\n    def addTwoNumbers(self, l1: Optional[ListNode], l2: Optional[ListNode]) -> Optional[ListNode]:\n        dummy = ListNode(0)\n        curr = dummy\n        carry = 0\n        while l1 or l2 or carry:\n            v1 = l1.val if l1 else 0\n            v2 = l2.val if l2 else 0\n            val = v1 + v2 + carry\n            carry = val // 10\n            curr.next = ListNode(val % 10)\n            curr = curr.next\n            l1 = l1.next if l1 else None\n            l2 = l2.next if l2 else None\n        return dummy.next`,
      cpp: `class Solution {\npublic:\n    ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {\n        ListNode dummy(0);\n        ListNode* curr = &dummy;\n        int carry = 0;\n        while (l1 || l2 || carry) {\n            int sum = (l1 ? l1->val : 0) + (l2 ? l2->val : 0) + carry;\n            carry = sum / 10;\n            curr->next = new ListNode(sum % 10);\n            curr = curr->next;\n            if (l1) l1 = l1->next;\n            if (l2) l2 = l2->next;\n        }\n        return dummy.next;\n    }\n};`,
      javascript: `function addTwoNumbers(l1, l2) {\n    let dummy = new ListNode(0);\n    let curr = dummy;\n    let carry = 0;\n    while (l1 || l2 || carry) {\n        let sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;\n        carry = Math.floor(sum / 10);\n        curr.next = new ListNode(sum % 10);\n        curr = curr.next;\n        if (l1) l1 = l1.next;\n        if (l2) l2 = l2.next;\n    }\n    return dummy.next;\n}`
    },
    testCases: [
      { id: 'tc-1', input: 'l1 = [2, 4, 3], l2 = [5, 6, 4]', expectedOutput: '[7, 0, 8]', isSample: true },
      { id: 'tc-2', input: 'l1 = [0], l2 = [0]', expectedOutput: '[0]', isSample: true }
    ],
    editorial: {
      approach: 'Elementary Addition simulation with carry handling node by node.',
      timeComplexity: 'O(max(N, M)) - N and M represent length of l1 and l2.',
      spaceComplexity: 'O(max(N, M)) - Length of new linked list is at most max(N, M) + 1.',
      code: `public ListNode addTwoNumbers(ListNode l1, ListNode l2) { ... }`
    },
    hints: [
      'Keep track of the carry using a simple integer variable.',
      'Simulate column-by-column addition starting from the head of the list.'
    ]
  },
  {
    id: 'p-3',
    title: 'Valid Parentheses',
    difficulty: 'EASY',
    category: 'Stack & Queue',
    status: 'SOLVED',
    acceptance: '40.3%',
    description: 'Given a string `s` containing just the characters `(`, `)`, `{`, `}`, `[` and `]`, determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.\n3. Every close bracket has a corresponding open bracket of the same type.',
    examples: [
      { input: 's = "()"', output: 'true' },
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' }
    ],
    constraints: ['1 <= s.length <= 10^4', 's consists of parentheses only `()[]{}`.'],
    starterCode: {
      java: `class Solution {\n    public boolean isValid(String s) {\n        Stack<Character> stack = new Stack<>();\n        for (char c : s.toCharArray()) {\n            if (c == '(') stack.push(')');\n            else if (c == '{') stack.push('}');\n            else if (c == '[') stack.push(']');\n            else if (stack.isEmpty() || stack.pop() != c) return false;\n        }\n        return stack.isEmpty();\n    }\n}`,
      python: `class Solution:\n    def isValid(self, s: str) -> bool:\n        stack = []\n        mapping = {')': '(', '}': '{', ']': '['}\n        for char in s:\n            if char in mapping:\n                top_element = stack.pop() if stack else '#'\n                if mapping[char] != top_element:\n                    return False\n            else:\n                stack.append(char)\n        return not stack`,
      cpp: `class Solution {\npublic:\n    bool isValid(string s) {\n        stack<char> st;\n        for (char c : s) {\n            if (c == '(' || c == '{' || c == '[') st.push(c);\n            else {\n                if (st.empty()) return false;\n                if (c == ')' && st.top() != '(') return false;\n                if (c == '}' && st.top() != '{') return false;\n                if (c == ']' && st.top() != '[') return false;\n                st.pop();\n            }\n        }\n        return st.empty();\n    }\n};`,
      javascript: `function isValid(s) {\n    const stack = [];\n    const map = { ')': '(', '}': '{', ']': '[' };\n    for (let char of s) {\n        if (map[char]) {\n            if (stack.pop() !== map[char]) return false;\n        } else {\n            stack.push(char);\n        }\n    }\n    return stack.length === 0;\n}`
    },
    testCases: [
      { id: 'tc-1', input: 's = "()[]{}"', expectedOutput: 'true', isSample: true },
      { id: 'tc-2', input: 's = "(]"', expectedOutput: 'false', isSample: true }
    ],
    editorial: {
      approach: 'Use a Stack. When encountering an open bracket, push it onto stack. When encountering a closing bracket, check if top of stack matches.',
      timeComplexity: 'O(N) - We traverse the string of length N once.',
      spaceComplexity: 'O(N) - Worst case stack holds N characters.',
      code: `public boolean isValid(String s) { ... }`
    },
    hints: [
      'Which data structure obeys Last-In-First-Out (LIFO)?',
      'Use a Stack to process brackets from left to right.'
    ]
  }
];
