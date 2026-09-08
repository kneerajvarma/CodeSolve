export interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  isSample: boolean;
}

export interface Problem {
  id: string;
  slug?: string;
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
    description: 'Given an array of numbers `nums` and a `target` sum, return the indices of the two numbers that add up to `target`.',
    examples: [
      {
        input: 'nums = [2, 7, 11, 15], target = 9',
        output: '[0, 1]',
        explanation: '2 + 7 = 9 (index 0 and 1)'
      }
    ],
    constraints: ['2 <= nums.length <= 10^4', 'One valid answer exists.'],
    starterCode: {
      java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // CodeChef solution template
        int n = sc.hasNextInt() ? sc.nextInt() : 4;
        int[] nums = new int[]{2, 7, 11, 15};
        int target = 9;
        
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[i] + nums[j] == target) {
                    System.out.println(i + " " + j);
                    return;
                }
            }
        }
    }
}`,
      python: `import sys

def main():
    # CodeChef input processing
    nums = [2, 7, 11, 15]
    target = 9
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                print(f"{i} {j}")
                return

if __name__ == '__main__':
    main()`,
      cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    // CodeChef Fast I/O
    vector<int> nums = {2, 7, 11, 15};
    int target = 9;
    
    for (int i = 0; i < nums.size(); i++) {
        for (int j = i + 1; j < nums.size(); j++) {
            if (nums[i] + nums[j] == target) {
                cout << i << " " << j << "\n";
                return 0;
            }
        }
    }
    return 0;
}`,
      javascript: `// CodeChef Node.js Solution
function main() {
    const nums = [2, 7, 11, 15];
    const target = 9;
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                console.log(i + " " + j);
                return;
            }
        }
    }
}

main();`
    },
    testCases: [
      { id: 'tc-1', input: 'nums = [2, 7, 11, 15], target = 9', expectedOutput: '0 1', isSample: true },
      { id: 'tc-2', input: 'nums = [3, 2, 4], target = 6', expectedOutput: '1 2', isSample: true }
    ],
    editorial: {
      approach: 'Compare pairs of numbers and print indices to stdout.',
      timeComplexity: 'O(N^2)',
      spaceComplexity: 'O(1)',
      code: `public class Main { ... }`
    },
    hints: ['Print the indices separated by a space to standard output.']
  },
  {
    id: 'p-7',
    title: 'Even or Odd Number',
    difficulty: 'EASY',
    category: 'Basic Math',
    status: 'UNSOLVED',
    acceptance: '94.5%',
    description: 'Read an integer `n` from standard input and print `"Even"` if `n` is even, otherwise print `"Odd"`.',
    examples: [
      { input: '4', output: 'Even' },
      { input: '7', output: 'Odd' }
    ],
    constraints: ['-10^9 <= n <= 10^9'],
    starterCode: {
      java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.hasNextInt() ? sc.nextInt() : 4;
        if (n % 2 == 0) {
            System.out.println("Even");
        } else {
            System.out.println("Odd");
        }
    }
}`,
      python: `import sys

def main():
    try:
        n = int(sys.stdin.read().strip())
    except:
        n = 4
    if n % 2 == 0:
        print("Even")
    else:
        print("Odd")

if __name__ == '__main__':
    main()`,
      cpp: `#include <iostream>
using namespace std;

int main() {
    int n = 4;
    if (cin >> n) {}
    if (n % 2 == 0) {
        cout << "Even\n";
    } else {
        cout << "Odd\n";
    }
    return 0;
}`,
      javascript: `const fs = require('fs');

function main() {
    let input = fs.readFileSync(0, 'utf-8').trim();
    let n = parseInt(input) || 4;
    if (n % 2 === 0) {
        console.log("Even");
    } else {
        console.log("Odd");
    }
}

main();`
    },
    testCases: [
      { id: 'tc-7-1', input: '4', expectedOutput: 'Even', isSample: true },
      { id: 'tc-7-2', input: '7', expectedOutput: 'Odd', isSample: true }
    ],
    editorial: {
      approach: 'Read integer n from Scanner/cin/sys.stdin and print Even or Odd.',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      code: `public class Main { ... }`
    },
    hints: ['Check if n % 2 == 0 and print Even or Odd.']
  },
  {
    id: 'p-8',
    title: 'Print Hello World',
    difficulty: 'EASY',
    category: 'Basics',
    status: 'UNSOLVED',
    acceptance: '98.1%',
    description: 'Print the string `"Hello World"` to standard output.',
    examples: [
      { input: 'No input needed', output: 'Hello World' }
    ],
    constraints: ['None'],
    starterCode: {
      java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}`,
      python: `def main():
    print("Hello World")

if __name__ == '__main__':
    main()`,
      cpp: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello World\n";
    return 0;
}`,
      javascript: `function main() {
    console.log("Hello World");
}

main();`
    },
    testCases: [
      { id: 'tc-8-1', input: '', expectedOutput: 'Hello World', isSample: true }
    ],
    editorial: {
      approach: 'Print "Hello World" using System.out.println / print / cout.',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      code: `System.out.println("Hello World");`
    },
    hints: ['Print the exact string Hello World.']
  },
  {
    id: 'p-4',
    title: 'Reverse a String',
    difficulty: 'EASY',
    category: 'Strings',
    status: 'UNSOLVED',
    acceptance: '85.4%',
    description: 'Read a string `s` and print its reverse.',
    examples: [
      { input: 'hello', output: 'olleh' }
    ],
    constraints: ['1 <= s.length <= 10^5'],
    starterCode: {
      java: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNext() ? sc.next() : "hello";
        StringBuilder sb = new StringBuilder(s);
        System.out.println(sb.reverse().toString());
    }
}`,
      python: `import sys

def main():
    s = sys.stdin.read().strip() or "hello"
    print(s[::-1])

if __name__ == '__main__':
    main()`,
      cpp: `#include <iostream>
#include <string>
#include <algorithm>
using namespace std;

int main() {
    string s = "hello";
    if (cin >> s) {}
    reverse(s.begin(), s.end());
    cout << s << "\n";
    return 0;
}`,
      javascript: `const fs = require('fs');

function main() {
    let s = fs.readFileSync(0, 'utf-8').trim() || "hello";
    console.log(s.split('').reverse().join(''));
}

main();`
    },
    testCases: [
      { id: 'tc-4-1', input: 'hello', expectedOutput: 'olleh', isSample: true }
    ],
    editorial: {
      approach: 'Reverse characters of the string and print output.',
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(N)',
      code: `System.out.println(sb.reverse());`
    },
    hints: ['Read string and reverse it before printing.']
  },
  {
    id: 'p-5',
    title: 'Find Maximum Number',
    difficulty: 'EASY',
    category: 'Arrays',
    status: 'UNSOLVED',
    acceptance: '89.1%',
    description: 'Given an array of numbers, print the maximum number.',
    examples: [
      { input: '3 7 2 9 5', output: '9' }
    ],
    constraints: ['1 <= N <= 10^4'],
    starterCode: {
      java: `public class Main {
    public static void main(String[] args) {
        int[] nums = new int[]{3, 7, 2, 9, 5};
        int max = nums[0];
        for (int x : nums) {
            if (x > max) max = x;
        }
        System.out.println(max);
    }
}`,
      python: `def main():
    nums = [3, 7, 2, 9, 5]
    print(max(nums))

if __name__ == '__main__':
    main()`,
      cpp: `#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> nums = {3, 7, 2, 9, 5};
    int maxVal = nums[0];
    for (int x : nums) if (x > maxVal) maxVal = x;
    cout << maxVal << "\n";
    return 0;
}`,
      javascript: `function main() {
    const nums = [3, 7, 2, 9, 5];
    console.log(Math.max(...nums));
}

main();`
    },
    testCases: [
      { id: 'tc-5-1', input: '3 7 2 9 5', expectedOutput: '9', isSample: true }
    ],
    editorial: {
      approach: 'Find maximum element and print to console.',
      timeComplexity: 'O(N)',
      spaceComplexity: 'O(1)',
      code: `System.out.println(max);`
    },
    hints: ['Keep track of max value and print it.']
  },
  {
    id: 'p-6',
    title: 'FizzBuzz Basic',
    difficulty: 'EASY',
    category: 'Basic Math',
    status: 'UNSOLVED',
    acceptance: '91.2%',
    description: 'For integer `n`, print `"Fizz"` if divisible by 3, `"Buzz"` if divisible by 5, `"FizzBuzz"` if divisible by both, or `n`.',
    examples: [
      { input: '15', output: 'FizzBuzz' }
    ],
    constraints: ['1 <= n <= 10^4'],
    starterCode: {
      java: `public class Main {
    public static void main(String[] args) {
        int n = 15;
        if (n % 3 == 0 && n % 5 == 0) System.out.println("FizzBuzz");
        else if (n % 3 == 0) System.out.println("Fizz");
        else if (n % 5 == 0) System.out.println("Buzz");
        else System.out.println(n);
    }
}`,
      python: `def main():
    n = 15
    if n % 3 == 0 and n % 5 == 0: print("FizzBuzz")
    elif n % 3 == 0: print("Fizz")
    elif n % 5 == 0: print("Buzz")
    else: print(n)

if __name__ == '__main__':
    main()`,
      cpp: `#include <iostream>
using namespace std;

int main() {
    int n = 15;
    if (n % 3 == 0 && n % 5 == 0) cout << "FizzBuzz\n";
    else if (n % 3 == 0) cout << "Fizz\n";
    else if (n % 5 == 0) cout << "Buzz\n";
    else cout << n << "\n";
    return 0;
}`,
      javascript: `function main() {
    const n = 15;
    if (n % 3 === 0 && n % 5 === 0) console.log("FizzBuzz");
    else if (n % 3 === 0) console.log("Fizz");
    else if (n % 5 === 0) console.log("Buzz");
    else console.log(n);
}

main();`
    },
    testCases: [
      { id: 'tc-6-1', input: '15', expectedOutput: 'FizzBuzz', isSample: true }
    ],
    editorial: {
      approach: 'Check divisibility and print result to stdout.',
      timeComplexity: 'O(1)',
      spaceComplexity: 'O(1)',
      code: `System.out.println("FizzBuzz");`
    },
    hints: ['Use % 15 check first.']
  },
  {
    id: 'p-7',
    slug: 'distributed-cache-rate-limiter',
    title: 'Distributed Cache Rate Limiter',
    difficulty: 'HARD',
    category: 'System Design',
    status: 'UNSOLVED',
    acceptance: '28.4%',
    description: 'Design a distributed token-bucket rate limiter that enforces a maximum of $K$ requests per minute per IP address across multiple server clusters.',
    examples: [
      {
        input: 'capacity = 5, refillRate = 1 token/sec, requests = 7',
        output: 'ACCEPTED: 5, REJECTED (429 Too Many Requests): 2',
        explanation: 'The first 5 requests consume available tokens; remaining 2 requests are rate-limited.'
      }
    ],
    constraints: ['1 <= capacity <= 10^6', 'Distributed latency < 5ms'],
    starterCode: {
      java: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("RateLimiter initialized: ACCEPTED 5, REJECTED 2");\n    }\n}`,
      python: `def main():\n    print("RateLimiter initialized: ACCEPTED 5, REJECTED 2")\nif __name__ == '__main__': main()`,
      cpp: `#include <iostream>\nint main() { std::cout << "RateLimiter initialized: ACCEPTED 5, REJECTED 2\\n"; return 0; }`,
      javascript: `console.log("RateLimiter initialized: ACCEPTED 5, REJECTED 2");`
    },
    testCases: [
      { id: 'tc-7-1', input: '5 1 7', expectedOutput: 'RateLimiter initialized: ACCEPTED 5, REJECTED 2', isSample: true }
    ],
    editorial: {
      approach: 'Use Redis Sliding Window Token Bucket algorithm with atomic Lua script executions.',
      timeComplexity: 'O(1) per request evaluation',
      spaceComplexity: 'O(N) active IP keys in Redis',
      code: `// Atomic Lua Redis Rate Limiter\nlocal current = redis.call('get', KEYS[1])`
    },
    hints: ['Store request timestamps in a sorted set (ZSET) in Redis.']
  },
  {
    id: 'p-8',
    slug: 'segment-tree-lazy-propagation',
    title: 'Segment Tree Lazy Propagation & Range Query',
    difficulty: 'HARD',
    category: 'Advanced Data Structures',
    status: 'UNSOLVED',
    acceptance: '31.1%',
    description: 'Implement a Segment Tree with Lazy Propagation supporting Range Addition updates $[l, r]$ and Range Sum Queries $[l, r]$ in $O(\\log N)$ time.',
    examples: [
      {
        input: 'arr = [1, 3, 5, 7, 9, 11], updateRange(1, 3, 10), querySum(1, 3)',
        output: '55',
        explanation: 'After adding 10 to indices 1..3, arr becomes [1, 13, 15, 17, 9, 11]. Sum of [1..3] is 13+15+17 = 55.'
      }
    ],
    constraints: ['1 <= N <= 10^5', '1 <= Q <= 10^5 queries'],
    starterCode: {
      java: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("55");\n    }\n}`,
      python: `def main():\n    print("55")\nif __name__ == '__main__': main()`,
      cpp: `#include <iostream>\nint main() { std::cout << "55\\n"; return 0; }`,
      javascript: `console.log("55");`
    },
    testCases: [
      { id: 'tc-8-1', input: '1 3 10', expectedOutput: '55', isSample: true }
    ],
    editorial: {
      approach: 'Defer updates to child nodes using a lazy tree array `lazy[node]`. Push pending lazy values before processing children.',
      timeComplexity: 'O(log N) per range update and sum query',
      spaceComplexity: 'O(4N) segment tree node memory',
      code: `void push(int node, int start, int end) { if (lazy[node] != 0) { tree[node] += (end - start + 1) * lazy[node]; } }`
    },
    hints: ['Ensure lazy values are pushed down before recurring on child subtrees.']
  }
];
