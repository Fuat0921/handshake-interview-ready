import type { CodingChallenge } from '../../types';

export const APPLE_CHALLENGES: CodingChallenge[] = [
  {
    id: 'apple-rotate-image',
    companyId: 'apple',
    title: 'Rotate Image',
    difficulty: 'Medium',
    topics: ['Arrays'],
    estimatedMinutes: 20,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'Apple',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://leetcode.com/problems/rotate-image/',
      sourceLabel: 'LeetCode #48 — Rotate Image',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Directly reported',
      recommendationReason:
        'Classic in-place matrix transformation frequently reported in Apple SWE screens for testing index accuracy and O(1) extra space.',
      leetcodeUrl: 'https://leetcode.com/problems/rotate-image/',
      leetcodeLabel: 'LC 48',
    },
    description:
      'You are given an `n x n` 2D matrix representing an image. Rotate the image **90 degrees clockwise** **in-place** (and return the rotated matrix for verification).\n\nAvoid allocating a second `n x n` matrix.',
    simpleExplanation:
      'Rotating a square picture 90° clockwise takes just two easy flips: (1) swap elements across the main top-left to bottom-right diagonal (transpose), and (2) reverse every row left-to-right!',
    examples: [
      {
        input: 'matrix = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]',
        output: '[[7, 4, 1], [8, 5, 2], [9, 6, 3]]',
      },
    ],
    constraints: [
      'n == len(matrix) == len(matrix[i])',
      '0 <= n <= 20',
      '-1000 <= matrix[i][j] <= 1000',
    ],
    functionName: 'rotate_image',
    starterCode: `def rotate_image(matrix: list[list[int]]) -> list[list[int]]:
    """Rotate the n x n matrix 90 degrees clockwise in-place and return it."""
    # Your code here
    return matrix
`,
    hints: [
      'Notice how row 0 becomes the last column, row 1 becomes the second-to-last column, and so on.',
      'No extra data structure is needed—only in-place element swaps.',
      'Step 1: Transpose (`swap matrix[i][j], matrix[j][i]` for `j > i`). Step 2: Reverse each row (`matrix[i].reverse()`).',
    ],
    exampleWalkthrough:
      'For `[[1,2],[3,4]]`: transpose swaps `2` and `3` -> `[[1,3],[2,4]]`. Reversing each row gives `[[3,1],[4,2]]`, which is rotated 90° clockwise.',
    referenceSolution: `def rotate_image(matrix: list[list[int]]) -> list[list[int]]:
    n = len(matrix)
    if n <= 1:
        return matrix
    # Transpose across main diagonal
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    # Reverse each row
    for row in matrix:
        row.reverse()
    return matrix
`,
    explanation:
      'Transposing maps `(r, c) -> (c, r)`, and reversing each row maps `(c, r) -> (c, n - 1 - r)`, which is the exact 90° clockwise coordinate transform.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    visibleTests: [
      {
        id: 'a1-v1',
        label: '3x3 matrix',
        args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]],
        expected: [[7, 4, 1], [8, 5, 2], [9, 6, 3]],
        displayInput: '[[1,2,3],[4,5,6],[7,8,9]]',
        displayExpected: '[[7,4,1],[8,5,2],[9,6,3]]',
      },
      {
        id: 'a1-v2',
        label: '2x2 matrix',
        args: [[[1, 2], [3, 4]]],
        expected: [[3, 1], [4, 2]],
        displayInput: '[[1,2],[3,4]]',
        displayExpected: '[[3,1],[4,2]]',
      },
      {
        id: 'a1-v3',
        label: 'Boundary: 1x1 matrix',
        args: [[[9]]],
        expected: [[9]],
        isBoundary: true,
        displayInput: '[[9]]',
        displayExpected: '[[9]]',
      },
    ],
    hiddenTests: [
      {
        id: 'a1-h1',
        label: '4x4 matrix',
        args: [[[5, 1, 9, 11], [2, 4, 8, 10], [13, 3, 6, 7], [15, 14, 12, 16]]],
        expected: [[15, 13, 2, 5], [14, 3, 4, 1], [12, 6, 8, 9], [16, 7, 10, 11]],
        displayInput: '4x4 matrix',
        displayExpected: 'rotated 4x4 matrix',
      },
      {
        id: 'a1-h2',
        label: 'Boundary: empty matrix',
        args: [[]],
        expected: [],
        isBoundary: true,
        displayInput: '[]',
        displayExpected: '[]',
      },
      {
        id: 'a1-h3',
        label: 'Negative values',
        args: [[[-1, -2], [-3, -4]]],
        expected: [[-3, -1], [-4, -2]],
        displayInput: '[[-1,-2],[-3,-4]]',
        displayExpected: '[[-3,-1],[-4,-2]]',
      },
      {
        id: 'a1-h4',
        label: 'Identity-style matrix',
        args: [[[1, 0, 0], [0, 1, 0], [0, 0, 1]]],
        expected: [[0, 0, 1], [0, 1, 0], [1, 0, 0]],
        displayInput: '3x3 identity',
        displayExpected: 'anti-diagonal 3x3',
      },
      {
        id: 'a1-h5',
        label: 'Uniform values',
        args: [[[7, 7], [7, 7]]],
        expected: [[7, 7], [7, 7]],
        isBoundary: true,
        displayInput: '[[7,7],[7,7]]',
        displayExpected: '[[7,7],[7,7]]',
      },
    ],
    comparisonMode: 'matrix_exact',
    followUpQuestions: [
      {
        id: 'a1-f1',
        question: 'How would you change the algorithm to rotate 90° counter-clockwise instead?',
        sampleGuidance: 'Reverse each row first and then transpose (or transpose and reverse each column).',
        keywords: ['reverse', 'column', 'transpose'],
      },
      {
        id: 'a1-f2',
        question: 'Why must the inner loop start at `j = i + 1` during transpose?',
        sampleGuidance: 'Starting at 0 would swap every off-diagonal pair twice, returning the matrix to its original state.',
        keywords: ['twice', 'undo', 'diagonal'],
      },
      {
        id: 'a1-f3',
        question: 'What is the time and space complexity?',
        sampleGuidance: 'O(n²) time to touch every element a constant number of times, and O(1) auxiliary space.',
        keywords: ['o(n', 'o(1)'],
      },
    ],
  },
  {
    id: 'apple-merge-k-sorted-lists',
    companyId: 'apple',
    title: 'Merge K Sorted Lists',
    difficulty: 'Hard',
    topics: ['Linked Lists', 'Sorting'],
    estimatedMinutes: 30,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'Apple',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://leetcode.com/problems/merge-k-sorted-lists/',
      sourceLabel: 'LeetCode #23 — Merge k Sorted Lists',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Directly reported',
      recommendationReason:
        'Frequently listed in Apple interview loops to evaluate heap/priority-queue mastery and pointer/merge trade-offs.',
      leetcodeUrl: 'https://leetcode.com/problems/merge-k-sorted-lists/',
      leetcodeLabel: 'LC 23',
    },
    description:
      'You are given `k` sorted integer lists inside `lists` (each representing a sorted linked list in ascending order). Merge all `k` sorted lists into **one single sorted list** and return it.\n\nImplement an `O(N log k)` solution using a min-heap (`heapq`) or divide-and-conquer merging rather than concatenating and calling `sorted()`.',
    simpleExplanation:
      'Put the very first number from each sorted list into a tiny basket that always hands you the smallest item (a min-heap). Keep picking the smallest number out, and replace it with the next number from whichever list it came from!',
    examples: [
      {
        input: 'lists = [[1, 4, 5], [1, 3, 4], [2, 6]]',
        output: '[1, 1, 2, 3, 4, 4, 5, 6]',
      },
    ],
    constraints: [
      '0 <= k <= 10^4',
      'Each individual list is already sorted in non-decreasing order.',
      'Some or all sub-lists may be empty.',
    ],
    functionName: 'merge_k_sorted',
    starterCode: `import heapq

def merge_k_sorted(lists: list[list[int]]) -> list[int]:
    """Merge k sorted lists into one sorted list in O(N log k) time."""
    # Your code here
    pass
`,
    hints: [
      'Because each list is already sorted, the global smallest unmerged value must be at the front of one of the `k` lists.',
      'A min-heap (`heapq`) of size at most `k` lets you pop the smallest head in O(log k) time.',
      'Push `(lists[i][0], i, 0)` for each non-empty list. While heap is non-empty, pop `(val, i, idx)`, append `val` to output, and push `(lists[i][idx+1], i, idx+1)` if it exists.',
    ],
    exampleWalkthrough:
      'Heap starts `[(1,0,0), (1,1,0), (2,2,0)]`. Pop `(1,0,0)` -> push `(4,0,1)`. Pop `(1,1,0)` -> push `(3,1,1)`. Pop `(2,2,0)` -> push `(6,2,1)`. Continue until empty: `[1,1,2,3,4,4,5,6]`.',
    referenceSolution: `import heapq

def merge_k_sorted(lists: list[list[int]]) -> list[int]:
    heap: list[tuple[int, int, int]] = []
    for i, lst in enumerate(lists):
        if lst:
            heapq.heappush(heap, (lst[0], i, 0))

    merged: list[int] = []
    while heap:
        val, list_idx, elem_idx = heapq.heappop(heap)
        merged.append(val)
        next_idx = elem_idx + 1
        if next_idx < len(lists[list_idx]):
            heapq.heappush(heap, (lists[list_idx][next_idx], list_idx, next_idx))
    return merged
`,
    explanation:
      'Keeping at most one frontier element per list inside a min-heap bounds heap operations to O(log k). Storing `(val, list_idx, elem_idx)` breaks ties deterministically and tracks the next element cleanly.',
    timeComplexity: 'O(N log k)',
    spaceComplexity: 'O(k) auxiliary (+ O(N) output)',
    visibleTests: [
      {
        id: 'a2-v1',
        label: 'Three sorted lists',
        args: [[[1, 4, 5], [1, 3, 4], [2, 6]]],
        expected: [1, 1, 2, 3, 4, 4, 5, 6],
        displayInput: '[[1,4,5],[1,3,4],[2,6]]',
        displayExpected: '[1,1,2,3,4,4,5,6]',
      },
      {
        id: 'a2-v2',
        label: 'Boundary: empty outer list',
        args: [[]],
        expected: [],
        isBoundary: true,
        displayInput: '[]',
        displayExpected: '[]',
      },
      {
        id: 'a2-v3',
        label: 'Boundary: contains empty sub-list',
        args: [[[]]],
        expected: [],
        isBoundary: true,
        displayInput: '[[]]',
        displayExpected: '[]',
      },
    ],
    hiddenTests: [
      {
        id: 'a2-h1',
        label: 'Mixed empty and non-empty lists',
        args: [[[], [3, 5], [], [-2, 0, 4]]],
        expected: [-2, 0, 3, 4, 5],
        isBoundary: true,
        displayInput: '[[],[3,5],[],[-2,0,4]]',
        displayExpected: '[-2,0,3,4,5]',
      },
      {
        id: 'a2-h2',
        label: 'Single list',
        args: [[[1, 2, 3]]],
        expected: [1, 2, 3],
        isBoundary: true,
        displayInput: '[[1,2,3]]',
        displayExpected: '[1,2,3]',
      },
      {
        id: 'a2-h3',
        label: 'Duplicate values across all lists',
        args: [[[2, 2], [2], [2, 2, 2]]],
        expected: [2, 2, 2, 2, 2, 2],
        displayInput: 'all 2s',
        displayExpected: '[2,2,2,2,2,2]',
      },
      {
        id: 'a2-h4',
        label: 'Negative and positive integers',
        args: [[[-10, -5, 0], [-7, 2], [-100, 100]]],
        expected: [-100, -10, -7, -5, 0, 2, 100],
        displayInput: '[[-10,-5,0],[-7,2],[-100,100]]',
        displayExpected: '[-100,-10,-7,-5,0,2,100]',
      },
      {
        id: 'a2-h5',
        label: 'Five single-element lists',
        args: [[[5], [1], [4], [2], [3]]],
        expected: [1, 2, 3, 4, 5],
        displayInput: '[[5],[1],[4],[2],[3]]',
        displayExpected: '[1,2,3,4,5]',
      },
    ],
    followUpQuestions: [
      {
        id: 'a2-f1',
        question: 'How does the min-heap approach compare to pairwise divide-and-conquer merging?',
        sampleGuidance: 'Both run in O(N log k) time. Divide-and-conquer uses O(1) extra space iteratively (great for linked lists with pointer reuse), while a min-heap generalizes well to streaming iterators.',
        keywords: ['o(n log k)', 'stream', 'space', 'divide'],
      },
      {
        id: 'a2-f2',
        question: 'Why do we include `list_idx` in the heap tuple `(val, list_idx, elem_idx)`?',
        sampleGuidance: 'It uniquely identifies which list to advance next and also acts as a tie-breaker so Python never tries to compare linked list nodes directly when values are equal.',
        keywords: ['tie', 'next', 'compare'],
      },
      {
        id: 'a2-f3',
        question: 'What is the complexity if you merged lists one by one sequentially instead?',
        sampleGuidance: 'Merging sequentially into one growing list takes O(N * k) time in the worst case because early elements get re-traversed k times.',
        keywords: ['n * k', 'nk', 'quadratic'],
      },
    ],
  },
  {
    id: 'apple-lru-cache',
    companyId: 'apple',
    title: 'LRU Cache',
    difficulty: 'Medium',
    topics: ['Hash Maps', 'Linked Lists'],
    estimatedMinutes: 30,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'Apple',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'United States / Global',
      sourceUrl: 'https://leetcode.com/problems/lru-cache/',
      sourceLabel: 'LeetCode #146 — LRU Cache',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Directly reported',
      recommendationReason:
        'Signature Apple data-structure design exercise testing O(1) hash map lookups combined with O(1) doubly-linked-list recency updates.',
      leetcodeUrl: 'https://leetcode.com/problems/lru-cache/',
      leetcodeLabel: 'LC 146',
    },
    description:
      'Design a **Least Recently Used (LRU) Cache** that supports `get(key)` and `put(key, value)` in **O(1) average time**.\n\n- `get(key)`: Return the value if present (marking it most recently used), otherwise return `-1`.\n- `put(key, value)`: Insert or update `key`. If inserting exceeds `capacity`, evict the **least recently used** key.\n\nYour function `simulate_lru(capacity, ops)` receives a positive `capacity` and a list of operations like `["put", 1, 1]` or `["get", 1]`. Return a list containing the return value of every `"get"` operation in order.',
    simpleExplanation:
      'Think of a bookshelf with limited slots. A dictionary lets you find any book instantly, and a doubly linked list keeps books lined up from least-recently read (left) to most-recently read (right). Every time you touch a book, move it to the right. If the shelf overflows, drop the book on the far left.',
    examples: [
      {
        input: 'capacity = 2, ops = [["put",1,1],["put",2,2],["get",1],["put",3,3],["get",2]]',
        output: '[1, -1]',
        explanation: 'Getting 1 marks it recent, so putting 3 evicts key 2.',
      },
    ],
    constraints: [
      '1 <= capacity <= 3000',
      '0 <= key, value <= 10^5',
      'Both get and put must run in O(1) average time.',
    ],
    functionName: 'simulate_lru',
    starterCode: `class _Node:
    def __init__(self, key: int = 0, val: int = 0):
        self.key = key
        self.val = val
        self.prev = None
        self.next = None

class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        # Initialize hash map and sentinel head/tail nodes

    def get(self, key: int) -> int:
        # Your code here
        return -1

    def put(self, key: int, value: int) -> None:
        # Your code here
        pass

def simulate_lru(capacity: int, ops: list[list]) -> list[int]:
    cache = LRUCache(capacity)
    out = []
    for op in ops:
        if op[0] == "put":
            cache.put(op[1], op[2])
        elif op[0] == "get":
            out.append(cache.get(op[1]))
    return out
`,
    hints: [
      'A single hash map gives O(1) lookup but cannot track recency order; an array tracks order but shifts in O(n).',
      'Pair a hash map `{key: Node}` with a **doubly linked list** using dummy `head` (LRU) and `tail` (MRU) sentinel nodes.',
      'Write two helpers: `_remove(node)` and `_add_to_tail(node)`. On `get`, move hit node to tail. On `put`, update or insert at tail, and if `len(map) > capacity`, remove `head.next`.',
    ],
    exampleWalkthrough:
      'Cap 2: `put(1,1)` -> `[1]`; `put(2,2)` -> `[1,2]`; `get(1)` returns `1` and moves 1 to MRU -> `[2,1]`; `put(3,3)` evicts LRU `2` -> `[1,3]`; `get(2)` returns `-1`.',
    referenceSolution: `class _Node:
    __slots__ = ("key", "val", "prev", "next")
    def __init__(self, key: int = 0, val: int = 0):
        self.key = key
        self.val = val
        self.prev = None
        self.next = None

class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.map: dict[int, _Node] = {}
        self.head = _Node()
        self.tail = _Node()
        self.head.next = self.tail
        self.tail.prev = self.head

    def _remove(self, node: _Node) -> None:
        p, n = node.prev, node.next
        p.next = n
        n.prev = p

    def _append(self, node: _Node) -> None:
        p = self.tail.prev
        p.next = node
        node.prev = p
        node.next = self.tail
        self.tail.prev = node

    def get(self, key: int) -> int:
        node = self.map.get(key)
        if not node:
            return -1
        self._remove(node)
        self._append(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        if key in self.map:
            node = self.map[key]
            node.val = value
            self._remove(node)
            self._append(node)
            return
        if len(self.map) >= self.capacity:
            lru = self.head.next
            self._remove(lru)
            del self.map[lru.key]
        node = _Node(key, value)
        self.map[key] = node
        self._append(node)

def simulate_lru(capacity: int, ops: list[list]) -> list[int]:
    cache = LRUCache(capacity)
    out = []
    for op in ops:
        if op[0] == "put":
            cache.put(op[1], op[2])
        elif op[0] == "get":
            out.append(cache.get(op[1]))
    return out
`,
    explanation:
      'Dummy sentinel head and tail nodes eliminate null-pointer edge cases when removing or appending at either end of the doubly linked list. Every `get` and `put` performs O(1) pointer rewiring and dictionary access.',
    timeComplexity: 'O(1) per get/put',
    spaceComplexity: 'O(capacity)',
    visibleTests: [
      {
        id: 'a3-v1',
        label: 'Standard eviction flow',
        args: [2, [['put', 1, 1], ['put', 2, 2], ['get', 1], ['put', 3, 3], ['get', 2], ['put', 4, 4], ['get', 1], ['get', 3], ['get', 4]]],
        expected: [1, -1, -1, 3, 4],
        displayInput: 'cap=2, 9 ops',
        displayExpected: '[1, -1, -1, 3, 4]',
      },
      {
        id: 'a3-v2',
        label: 'Update existing key refreshes recency',
        args: [2, [['put', 1, 10], ['put', 2, 20], ['put', 1, 15], ['put', 3, 30], ['get', 2], ['get', 1]]],
        expected: [-1, 15],
        displayInput: 'cap=2, update refreshes key 1',
        displayExpected: '[-1, 15]',
      },
      {
        id: 'a3-v3',
        label: 'Boundary: capacity 1',
        args: [1, [['put', 1, 1], ['put', 2, 2], ['get', 1], ['get', 2]]],
        expected: [-1, 2],
        isBoundary: true,
        displayInput: 'cap=1, put 1, put 2, get 1, get 2',
        displayExpected: '[-1, 2]',
      },
    ],
    hiddenTests: [
      {
        id: 'a3-h1',
        label: 'Get on empty cache',
        args: [2, [['get', 99], ['get', 0]]],
        expected: [-1, -1],
        isBoundary: true,
        displayInput: 'cap=2, gets on empty cache',
        displayExpected: '[-1, -1]',
      },
      {
        id: 'a3-h2',
        label: 'No get operations',
        args: [3, [['put', 1, 1], ['put', 2, 2]]],
        expected: [],
        isBoundary: true,
        displayInput: 'cap=3, puts only',
        displayExpected: '[]',
      },
      {
        id: 'a3-h3',
        label: 'Overwrite same key repeatedly without eviction',
        args: [1, [['put', 5, 1], ['put', 5, 2], ['put', 5, 3], ['get', 5]]],
        expected: [3],
        displayInput: 'cap=1, overwrite key 5',
        displayExpected: '[3]',
      },
      {
        id: 'a3-h4',
        label: 'Capacity 3 interleaving',
        args: [3, [['put', 1, 1], ['put', 2, 2], ['put', 3, 3], ['get', 1], ['get', 2], ['put', 4, 4], ['get', 3], ['get', 1]]],
        expected: [1, 2, -1, 1],
        displayInput: 'cap=3, interleaving',
        displayExpected: '[1, 2, -1, 1]',
      },
      {
        id: 'a3-h5',
        label: 'Zero value stored legitimately',
        args: [2, [['put', 1, 0], ['get', 1]]],
        expected: [0],
        isBoundary: true,
        displayInput: 'cap=2, value=0',
        displayExpected: '[0]',
      },
    ],
    followUpQuestions: [
      {
        id: 'a3-f1',
        question: 'Why do we store `key` inside each linked list node when we already have it in the dictionary?',
        sampleGuidance: 'When evicting the LRU node (`head.next`), we need `lru.key` to delete its entry from the hash map in O(1) time without scanning the dictionary.',
        keywords: ['evict', 'delete', 'map', 'o(1)'],
      },
      {
        id: 'a3-f2',
        question: 'How would you make this LRU cache safe for concurrent threads?',
        sampleGuidance: 'Protect mutations and lookups with a lock/mutex (or read-write note: `get` mutates recency order, so a simple exclusive mutex or sharded LRU caches are needed).',
        keywords: ['lock', 'mutex', 'thread', 'shard'],
      },
      {
        id: 'a3-f3',
        question: 'What built-in Python structure provides similar behavior, and why do interviewers still ask for the manual list?',
        sampleGuidance: '`collections.OrderedDict` offers `move_to_end` and `popitem(last=False)`. Interviewers prefer manual doubly linked lists to test pointer manipulation and O(1) design principles.',
        keywords: ['ordereddict', 'pointer'],
      },
    ],
  },
  {
    id: 'apple-longest-mountain',
    companyId: 'apple',
    title: 'Longest Mountain in Array',
    difficulty: 'Medium',
    topics: ['Arrays'],
    estimatedMinutes: 18,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'Apple',
      position: 'Software Engineering Intern',
      interviewYear: '2024',
      region: 'United States',
      sourceUrl: 'https://leetcode.com/problems/longest-mountain-in-array/',
      sourceLabel: 'LeetCode #845 — Longest Mountain in Array',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Directly reported',
      recommendationReason:
        'Clean linear-time boundary-checking array problem frequently reported in Apple phone screens.',
      leetcodeUrl: 'https://leetcode.com/problems/longest-mountain-in-array/',
      leetcodeLabel: 'LC 845',
    },
    description:
      'An array `sub` is a **mountain** if `len(sub) >= 3` and there exists a peak index `p` (`0 < p < len(sub) - 1`) such that elements strictly increase up to `p` and strictly decrease after `p`.\n\nGiven an integer array `arr`, return the length of the **longest contiguous mountain subarray**, or `0` if none exists.',
    simpleExplanation:
      'Walk along the array looking for peaks—points strictly taller than both neighbors. Whenever you find one, slide left while values keep going down and slide right while values keep going down, then measure the width!',
    examples: [
      {
        input: 'arr = [2, 1, 4, 7, 3, 2, 5]',
        output: '5',
        explanation: 'The longest mountain is [1, 4, 7, 3, 2] of length 5.',
      },
      {
        input: 'arr = [2, 2, 2]',
        output: '0',
        explanation: 'Equal adjacent numbers are flat, not strictly increasing/decreasing.',
      },
    ],
    constraints: [
      '0 <= len(arr) <= 10^4',
      '0 <= arr[i] <= 10^4',
    ],
    functionName: 'longest_mountain',
    starterCode: `def longest_mountain(arr: list[int]) -> int:
    """Return the length of the longest contiguous strictly climbing-then-falling mountain."""
    # Your code here
    pass
`,
    hints: [
      'A valid mountain always contains a unique local peak where `arr[i - 1] < arr[i] > arr[i + 1]`.',
      'Use two pointers (`left` and `right`) expanding outward from each peak, keeping O(1) extra space.',
      'After expanding `right` to the end of the downward slope, advance the main loop index `i = right` so every element is visited at most twice (O(n) total).',
    ],
    exampleWalkthrough:
      'In `[2, 1, 4, 7, 3, 2, 5]`, index 3 (`7`) satisfies `4 < 7 > 3`. Expand left: `4 -> 1` (stops at index 1). Expand right: `3 -> 2` (stops at index 5). Width = `5 - 1 + 1 = 5`.',
    referenceSolution: `def longest_mountain(arr: list[int]) -> int:
    n = len(arr)
    if n < 3:
        return 0
    best = 0
    i = 1
    while i < n - 1:
        if arr[i - 1] < arr[i] > arr[i + 1]:
            left = i - 1
            while left > 0 and arr[left - 1] < arr[left]:
                left -= 1
            right = i + 1
            while right < n - 1 and arr[right] > arr[right + 1]:
                right += 1
            best = max(best, right - left + 1)
            i = right
        else:
            i += 1
    return best
`,
    explanation:
      'Jumping `i` directly to `right` after measuring a mountain ensures each index is part of at most one slope expansion, achieving guaranteed O(n) time and O(1) space.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    visibleTests: [
      {
        id: 'a4-v1',
        label: 'Example 1: mountain of length 5',
        args: [[2, 1, 4, 7, 3, 2, 5]],
        expected: 5,
        displayInput: '[2, 1, 4, 7, 3, 2, 5]',
        displayExpected: '5',
      },
      {
        id: 'a4-v2',
        label: 'Example 2: flat plateau',
        args: [[2, 2, 2]],
        expected: 0,
        displayInput: '[2, 2, 2]',
        displayExpected: '0',
      },
      {
        id: 'a4-v3',
        label: 'Boundary: fewer than 3 elements',
        args: [[1, 2]],
        expected: 0,
        isBoundary: true,
        displayInput: '[1, 2]',
        displayExpected: '0',
      },
    ],
    hiddenTests: [
      {
        id: 'a4-h1',
        label: 'Boundary: empty list',
        args: [[]],
        expected: 0,
        isBoundary: true,
        displayInput: '[]',
        displayExpected: '0',
      },
      {
        id: 'a4-h2',
        label: 'Strictly increasing only',
        args: [[1, 2, 3, 4, 5]],
        expected: 0,
        displayInput: '[1, 2, 3, 4, 5]',
        displayExpected: '0',
      },
      {
        id: 'a4-h3',
        label: 'Strictly decreasing only',
        args: [[5, 4, 3, 2, 1]],
        expected: 0,
        displayInput: '[5, 4, 3, 2, 1]',
        displayExpected: '0',
      },
      {
        id: 'a4-h4',
        label: 'Two adjacent mountains sharing valley',
        args: [[1, 3, 1, 4, 6, 5, 2]],
        expected: 5,
        displayInput: '[1, 3, 1, 4, 6, 5, 2]',
        displayExpected: '5',
      },
      {
        id: 'a4-h5',
        label: 'Minimal mountain length 3',
        args: [[0, 2, 0]],
        expected: 3,
        isBoundary: true,
        displayInput: '[0, 2, 0]',
        displayExpected: '3',
      },
    ],
    followUpQuestions: [
      {
        id: 'a4-f1',
        question: 'Why does jumping `i = right` not miss any potential mountain?',
        sampleGuidance: 'Every index between the peak and `right` is strictly decreasing, so none of them can start climbing to a new peak until at earliest `right`.',
        keywords: ['decreasing', 'cannot', 'peak'],
      },
      {
        id: 'a4-f2',
        question: 'What is the time complexity of the nested while loops?',
        sampleGuidance: 'O(n) amortized total because the outer pointer jumps forward to `right`, and left expansions only traverse the upward slope which was not part of the previous mountain.',
        keywords: ['o(n)', 'amortized', 'once'],
      },
      {
        id: 'a4-f3',
        question: 'How would your code behave if the peak itself had two equal max values (a plateau)?',
        sampleGuidance: 'The strict inequality `arr[i - 1] < arr[i] > arr[i + 1]` skips plateaus automatically, returning 0 for flat-topped hills.',
        keywords: ['strict', 'plateau', 'equal'],
      },
    ],
  },
  {
    id: 'apple-valid-parentheses',
    companyId: 'apple',
    title: 'Balanced Delimiter Validator',
    difficulty: 'Easy',
    topics: ['Strings', 'Hash Maps'],
    estimatedMinutes: 12,
    sourceCategory: 'Role-related exercise',
    sourceMetadata: {
      company: 'Apple',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/valid-parentheses/',
      sourceLabel: 'LeetCode #20 — Valid Parentheses',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Role-related',
      recommendationReason:
        'Foundational parser / stack exercise useful for compiler, Swift tooling, and early-screen warmups.',
      leetcodeUrl: 'https://leetcode.com/problems/valid-parentheses/',
      leetcodeLabel: 'LC 20',
    },
    description:
      'Given a string `s` consisting only of bracket characters `"("`, `")"`, `"{"`, `"}"`, `"["`, and `"]"`, return `True` if every opening bracket is closed by the same type of bracket in the correct nesting order, and `False` otherwise.',
    simpleExplanation:
      'Treat a list as a stack of open brackets waiting for their partner. Push opening brackets on top; whenever a closing bracket arrives, check that it matches the very top open bracket and pop it off.',
    examples: [
      { input: 's = "({[]})"', output: 'True' },
      { input: 's = "(]"', output: 'False' },
    ],
    constraints: ['0 <= len(s) <= 10^4', 's contains only ()[]{} characters.'],
    functionName: 'is_valid_brackets',
    starterCode: `def is_valid_brackets(s: str) -> bool:
    """Return True if all brackets in s are properly matched and nested."""
    # Your code here
    pass
`,
    hints: [
      'The most recently opened bracket must always be the first one closed (LIFO order).',
      'Use a stack (Python `list`) and a closing-to-opening dictionary mapping.',
      'Push openers onto the stack. For a closer, verify the stack is non-empty and its top matches `pairs[ch]`. Return `len(stack) == 0` at the end.',
    ],
    exampleWalkthrough:
      'For `"({[]})"`: stack becomes `(`, `({`, `({[`. Seeing `]` matches `[` -> pop. Seeing `}` matches `{` -> pop. Seeing `)` matches `(` -> pop. Empty stack -> `True`.',
    referenceSolution: `def is_valid_brackets(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack: list[str] = []
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return len(stack) == 0
`,
    explanation:
      'A stack naturally enforces last-in, first-out nesting. Early returning on the first mismatch keeps the check fast, and checking `len(stack) == 0` catches leftover unclosed openers.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    visibleTests: [
      {
        id: 'a5-v1',
        label: 'Nested valid brackets',
        args: ['({[]})'],
        expected: true,
        displayInput: '"({[]})"',
        displayExpected: 'True',
      },
      {
        id: 'a5-v2',
        label: 'Mismatched pair',
        args: ['(]'],
        expected: false,
        displayInput: '"(]"',
        displayExpected: 'False',
      },
      {
        id: 'a5-v3',
        label: 'Boundary: empty string',
        args: [''],
        expected: true,
        isBoundary: true,
        displayInput: '""',
        displayExpected: 'True',
      },
    ],
    hiddenTests: [
      {
        id: 'a5-h1',
        label: 'Single opener unclosed',
        args: ['('],
        expected: false,
        isBoundary: true,
        displayInput: '"("',
        displayExpected: 'False',
      },
      {
        id: 'a5-h2',
        label: 'Leading closer',
        args: [')('],
        expected: false,
        isBoundary: true,
        displayInput: '")("',
        displayExpected: 'False',
      },
      {
        id: 'a5-h3',
        label: 'Crossed invalid nesting',
        args: ['([)]'],
        expected: false,
        displayInput: '"([)]"',
        displayExpected: 'False',
      },
      {
        id: 'a5-h4',
        label: 'Sequential pairs',
        args: ['()[]{}'],
        expected: true,
        displayInput: '"()[]{}"',
        displayExpected: 'True',
      },
      {
        id: 'a5-h5',
        label: 'Odd length unclosed tail',
        args: ['{[()]}['],
        expected: false,
        displayInput: '"{[()]}["',
        displayExpected: 'False',
      },
    ],
    followUpQuestions: [
      {
        id: 'a5-f1',
        question: 'Can you short-circuit odd-length strings before allocating a stack?',
        sampleGuidance: 'Yes! Valid bracket strings always contain matched pairs, so `if len(s) % 2 == 1: return False` saves work immediately.',
        keywords: ['odd', 'even', '% 2'],
      },
      {
        id: 'a5-f2',
        question: 'If there were only one bracket type `(` and `)`, how could you reduce space to O(1)?',
        sampleGuidance: 'Replace the stack with a single integer balance counter: +1 for `(`, -1 for `)`, fail if balance drops below 0, and require balance == 0 at the end.',
        keywords: ['counter', 'balance', 'o(1)'],
      },
      {
        id: 'a5-f3',
        question: 'What is the time and space complexity?',
        sampleGuidance: 'O(n) time to inspect every character once, and O(n) worst-case stack space when all characters are opening brackets.',
        keywords: ['o(n)'],
      },
    ],
  },
];
