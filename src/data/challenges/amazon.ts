import type { CodingChallenge } from '../../types';

export const AMAZON_CHALLENGES: CodingChallenge[] = [
  {
    id: 'amazon-top-k-frequent',
    companyId: 'amazon',
    title: 'Top K Frequent Elements',
    difficulty: 'Medium',
    topics: ['Hash Maps', 'Sorting'],
    estimatedMinutes: 20,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'Amazon',
      position: 'Software Development Engineer Intern',
      interviewYear: '2025',
      region: 'United States / Global',
      sourceUrl: 'https://leetcode.com/problems/top-k-frequent-elements/',
      sourceLabel: 'LeetCode #347 — Top K Frequent Elements',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'Classic heap/bucket-sort frequency pattern frequently reported in Amazon SDE intern prep.',
      leetcodeUrl: 'https://leetcode.com/problems/top-k-frequent-elements/',
      leetcodeLabel: 'LC 347',
    },
    description:
      'Given an integer list `nums` and integer `k`, return the `k` most frequent elements (in any order).',
    simpleExplanation:
      'Count how often each number appears using a dictionary. Then drop them into frequency buckets (index = count) and walk from the highest bucket down until you collect `k` numbers!',
    examples: [{ input: 'nums = [1,1,1,2,2,3], k = 2', output: '[1, 2]' }],
    constraints: ['1 <= k <= number of unique elements', '0 <= len(nums) <= 10^5'],
    functionName: 'top_k_frequent',
    starterCode: `def top_k_frequent(nums: list[int], k: int) -> list[int]:
    """Return the k most frequent elements in nums."""
    # Your code here
    pass
`,
    hints: [
      'First count frequencies in O(n) with `collections.Counter`.',
      'Use bucket sort (list of lists indexed by frequency) for O(n) total time, or a min-heap of size k for O(n log k).',
      'Walk buckets from `len(nums)` down to `1`, appending elements until `len(res) == k`.',
    ],
    exampleWalkthrough:
      'Counts `{1:3, 2:2, 3:1}`. Bucket 3 -> `[1]`, bucket 2 -> `[2]`, bucket 1 -> `[3]`. Top 2 -> `[1, 2]`.',
    referenceSolution: `from collections import Counter

def top_k_frequent(nums: list[int], k: int) -> list[int]:
    if not nums or k <= 0:
        return []
    freq = Counter(nums)
    buckets: list[list[int]] = [[] for _ in range(len(nums) + 1)]
    for val, count in freq.items():
        buckets[count].append(val)
    res: list[int] = []
    for count in range(len(nums), 0, -1):
        for val in buckets[count]:
            res.append(val)
            if len(res) == k:
                return res
    return res
`,
    explanation: 'Bucket sorting by frequency avoids sorting all elements or even building a heap, reaching optimal O(n) time.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    comparisonMode: 'unordered_ints',
    visibleTests: [
      { id: 'am1-v1', label: 'Top 2 of 3 unique', args: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2], displayInput: '[1,1,1,2,2,3], k=2', displayExpected: '[1, 2]' },
      { id: 'am1-v2', label: 'Single element', args: [[5], 1], expected: [5], isBoundary: true, displayInput: '[5], k=1', displayExpected: '[5]' },
      { id: 'am1-v3', label: 'Negative values', args: [[-1, -1, 2, 2, 2, 3], 2], expected: [2, -1], displayInput: '[-1,-1,2,2,2,3], k=2', displayExpected: '[2, -1]' },
    ],
    hiddenTests: [
      { id: 'am1-h1', label: 'k equals unique count', args: [[4, 1, 2, 4, 2], 3], expected: [4, 2, 1], displayInput: '[4,1,2,4,2], k=3', displayExpected: '[1,2,4]' },
      { id: 'am1-h2', label: 'Boundary: empty list', args: [[], 0], expected: [], isBoundary: true, displayInput: '[], k=0', displayExpected: '[]' },
      { id: 'am1-h3', label: 'All identical', args: [[7, 7, 7, 7], 1], expected: [7], displayInput: '[7,7,7,7], k=1', displayExpected: '[7]' },
      { id: 'am1-h4', label: 'Clear winner', args: [[9, 8, 9, 7, 9, 6, 9], 1], expected: [9], displayInput: 'four 9s', displayExpected: '[9]' },
      { id: 'am1-h5', label: 'Zero included', args: [[0, 0, 0, 1, 1, 2], 2], expected: [0, 1], isBoundary: true, displayInput: '[0,0,0,1,1,2], k=2', displayExpected: '[0, 1]' },
    ],
    followUpQuestions: [
      { id: 'am1-f1', question: 'When would a min-heap of size k beat bucket sort?', sampleGuidance: 'When `k` is tiny compared to `n` and you want O(u log k) time with only O(k) heap space (useful if unique counts are huge).', keywords: ['heap', 'small k', 'space'] },
      { id: 'am1-f2', question: 'What is the time complexity of the bucket approach?', sampleGuidance: 'O(n) time and O(n) space.', keywords: ['o(n)'] },
      { id: 'am1-f3', question: 'How would you handle ties deterministically?', sampleGuidance: 'Sort tied values inside each bucket or use a heap key of `(count, -val)`.', keywords: ['tie', 'sort'] },
    ],
  },
  {
    id: 'amazon-meeting-rooms-ii',
    companyId: 'amazon',
    title: 'Minimum Conference Rooms',
    difficulty: 'Medium',
    topics: ['Sorting', 'Arrays'],
    estimatedMinutes: 22,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'Amazon',
      position: 'Software Development Engineer Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://leetcode.com/problems/meeting-rooms-ii/',
      sourceLabel: 'LeetCode #253 — Meeting Rooms II',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'Interval scheduling with min-heaps is a staple Amazon OA and live interview pattern.',
      leetcodeUrl: 'https://leetcode.com/problems/meeting-rooms-ii/',
      leetcodeLabel: 'LC 253',
    },
    description:
      'Given a list of meeting intervals `[start, end]`, return the **minimum number of conference rooms** required so that no two overlapping meetings share a room. A meeting ending at time `t` frees its room for a meeting starting at time `t`.',
    simpleExplanation:
      'Sort meetings by start time. Keep a min-heap of end times for rooms currently in use. When the next meeting starts, if the earliest-ending room is already free, reuse it; otherwise open a new room!',
    examples: [{ input: 'intervals = [[0, 30], [5, 10], [15, 20]]', output: '2' }],
    constraints: ['0 <= len(intervals) <= 10^4', '0 <= start < end <= 10^6'],
    functionName: 'min_meeting_rooms',
    starterCode: `import heapq

def min_meeting_rooms(intervals: list[list[int]]) -> int:
    """Return the minimum number of meeting rooms required."""
    # Your code here
    pass
`,
    hints: [
      'Sort intervals by their start time first.',
      'Use a min-heap (`heapq`) tracking end times of active meetings.',
      'For each `[start, end]`: if `heap` and `heap[0] <= start`, pop the finished meeting. Push `end`. Answer is `len(heap)` (or peak size).',
    ],
    exampleWalkthrough:
      'Sort `[[0,30],[5,10],[15,20]]`. Start `[0,30]` -> heap `[30]`. `[5,10]` overlaps 30 -> heap `[10, 30]`. `[15,20]` reuses room ending at 10 -> pop 10, push 20 -> heap `[20, 30]`. Size = 2.',
    referenceSolution: `import heapq

def min_meeting_rooms(intervals: list[list[int]]) -> int:
    if not intervals:
        return 0
    intervals_sorted = sorted(intervals, key=lambda x: x[0])
    heap: list[int] = []
    for start, end in intervals_sorted:
        if heap and heap[0] <= start:
            heapq.heappop(heap)
        heapq.heappush(heap, end)
    return len(heap)
`,
    explanation: 'Because we pop at most one room per meeting added, `len(heap)` at the end equals the peak number of simultaneously active meetings.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    visibleTests: [
      { id: 'am2-v1', label: 'Two overlapping', args: [[[0, 30], [5, 10], [15, 20]]], expected: 2, displayInput: '[[0,30],[5,10],[15,20]]', displayExpected: '2' },
      { id: 'am2-v2', label: 'Back-to-back non-overlapping', args: [[[7, 10], [10, 12]]], expected: 1, isBoundary: true, displayInput: '[[7,10],[10,12]]', displayExpected: '1' },
      { id: 'am2-v3', label: 'Boundary: empty list', args: [[]], expected: 0, isBoundary: true, displayInput: '[]', displayExpected: '0' },
    ],
    hiddenTests: [
      { id: 'am2-h1', label: 'Single meeting', args: [[[1, 5]]], expected: 1, isBoundary: true, displayInput: '[[1,5]]', displayExpected: '1' },
      { id: 'am2-h2', label: 'All overlap at t=5', args: [[[1, 10], [2, 8], [3, 7], [4, 6]]], expected: 4, displayInput: '4 nested intervals', displayExpected: '4' },
      { id: 'am2-h3', label: 'Unsorted input', args: [[[15, 20], [0, 5], [5, 10]]], expected: 1, displayInput: 'unsorted non-overlapping', displayExpected: '1' },
      { id: 'am2-h4', label: 'Duplicate intervals', args: [[[2, 6], [2, 6], [2, 6]]], expected: 3, displayInput: '3 identical intervals', displayExpected: '3' },
      { id: 'am2-h5', label: 'Multiple waves', args: [[[0, 5], [1, 6], [5, 10], [6, 11], [10, 15]]], expected: 2, displayInput: '2 waves', displayExpected: '2' },
    ],
    followUpQuestions: [
      { id: 'am2-f1', question: 'What is the alternative sweep-line solution using two sorted arrays?', sampleGuidance: 'Sort all `starts` and all `ends` separately; walk two pointers incrementing rooms on start and decrementing on end.', keywords: ['sweep', 'two pointer', 'starts', 'ends'] },
      { id: 'am2-f2', question: 'What if a meeting ending at `t` needed a 5-minute cleanup buffer?', sampleGuidance: 'Compare `heap[0] + 5 <= start` (or push `end + 5` into the heap).', keywords: ['buffer', 'end + 5', '+ 5'] },
      { id: 'am2-f3', question: 'What is the time complexity?', sampleGuidance: 'O(n log n) due to sorting and up to n heap push/pop operations.', keywords: ['n log n'] },
    ],
  },
  {
    id: 'amazon-rotting-oranges',
    companyId: 'amazon',
    title: 'Rotting Oranges (Multi-Source BFS)',
    difficulty: 'Medium',
    topics: ['Graphs', 'Arrays'],
    estimatedMinutes: 22,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'Amazon',
      position: 'Software Development Engineer Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/rotting-oranges/',
      sourceLabel: 'LeetCode #994 — Rotting Oranges',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'Multi-source BFS wave simulation frequently practiced for Amazon SDE loops.',
      leetcodeUrl: 'https://leetcode.com/problems/rotting-oranges/',
      leetcodeLabel: 'LC 994',
    },
    description:
      'In an `m x n` grid, `0` is empty, `1` is a fresh orange, and `2` is a rotten orange. Every minute, any fresh orange 4-directionally adjacent to a rotten orange becomes rotten.\n\nReturn the **minimum number of minutes** until no fresh oranges remain, or `-1` if impossible.',
    simpleExplanation:
      'Put every initially rotten orange into a queue at minute 0. Each minute, process one full wave from the queue, infecting neighboring fresh oranges and counting how many remain. When done, return elapsed minutes if fresh == 0, else -1.',
    examples: [{ input: 'grid = [[2,1,1],[1,1,0],[0,1,1]]', output: '4' }],
    constraints: ['0 <= m, n <= 100'],
    functionName: 'oranges_rotting',
    starterCode: `from collections import deque

def oranges_rotting(grid: list[list[int]]) -> int:
    """Return minutes until all fresh oranges rot, or -1 if unreachable."""
    # Your code here
    pass
`,
    hints: [
      'Start BFS simultaneously from ALL rotten oranges (multi-source BFS).',
      'Count `fresh` oranges initially and push all `(r, c)` with value `2` into a `deque`.',
      'While `queue` and `fresh > 0`, process the current layer, turn fresh neighbors to `2`, decrement `fresh`, and increment `minutes`.',
    ],
    exampleWalkthrough:
      'Minute 0: 1 rotten at (0,0), 6 fresh. Wave 1 rots (0,1),(1,0). Wave 2 rots (0,2),(1,1). Wave 3 rots (2,1). Wave 4 rots (2,2). Return 4.',
    referenceSolution: `from collections import deque

def oranges_rotting(grid: list[list[int]]) -> int:
    if not grid or not grid[0]:
        return 0
    rows, cols = len(grid), len(grid[0])
    queue: deque[tuple[int, int]] = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                queue.append((r, c))
            elif grid[r][c] == 1:
                fresh += 1

    minutes = 0
    while queue and fresh > 0:
        for _ in range(len(queue)):
            r, c = queue.popleft()
            for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                    grid[nr][nc] = 2
                    fresh -= 1
                    queue.append((nr, nc))
        minutes += 1

    return minutes if fresh == 0 else -1
`,
    explanation: 'Multi-source BFS models simultaneous spread accurately because every cell enters the queue at its shortest possible distance from the nearest rotten source.',
    timeComplexity: 'O(m * n)',
    spaceComplexity: 'O(m * n)',
    visibleTests: [
      { id: 'am3-v1', label: 'Standard spread in 4 min', args: [[[2, 1, 1], [1, 1, 0], [0, 1, 1]]], expected: 4, displayInput: '[[2,1,1],[1,1,0],[0,1,1]]', displayExpected: '4' },
      { id: 'am3-v2', label: 'Unreachable fresh orange', args: [[[2, 1, 1], [0, 1, 1], [1, 0, 1]]], expected: -1, displayInput: 'isolated fresh orange', displayExpected: '-1' },
      { id: 'am3-v3', label: 'Boundary: no fresh oranges', args: [[[0, 2]]], expected: 0, isBoundary: true, displayInput: '[[0,2]]', displayExpected: '0' },
    ],
    hiddenTests: [
      { id: 'am3-h1', label: 'Empty grid', args: [[]], expected: 0, isBoundary: true, displayInput: '[]', displayExpected: '0' },
      { id: 'am3-h2', label: 'Fresh only, no rotten', args: [[[1]]], expected: -1, isBoundary: true, displayInput: '[[1]]', displayExpected: '-1' },
      { id: 'am3-h3', label: 'All empty', args: [[[0, 0], [0, 0]]], expected: 0, isBoundary: true, displayInput: 'all 0s', displayExpected: '0' },
      { id: 'am3-h4', label: 'Two sources meet in middle', args: [[[2, 1, 1, 1, 2]]], expected: 2, displayInput: '[[2,1,1,1,2]]', displayExpected: '2' },
      { id: 'am3-h5', label: 'Already rotten', args: [[[2, 2], [2, 2]]], expected: 0, displayInput: 'all 2s', displayExpected: '0' },
    ],
    followUpQuestions: [
      { id: 'am3-f1', question: 'Why is the loop guard `while queue and fresh > 0:` better than `while queue:`?', sampleGuidance: 'Once `fresh` hits 0, we stop immediately without adding an extra phantom minute for the final empty wave.', keywords: ['phantom', 'extra', 'minute'] },
      { id: 'am3-f2', question: 'Why doesn’t DFS easily find the minimum minutes here?', sampleGuidance: 'DFS explores one path deeply rather than level by level, so it cannot directly model simultaneous spread without tracking min timestamps.', keywords: ['simultaneous', 'level', 'shortest'] },
      { id: 'am3-f3', question: 'What is the time and space complexity?', sampleGuidance: 'O(m * n) time and O(m * n) space.', keywords: ['o(m * n)', 'o(mn)'] },
    ],
  },
  {
    id: 'amazon-longest-unique-substring',
    companyId: 'amazon',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    topics: ['Strings', 'Hash Maps'],
    estimatedMinutes: 18,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'Amazon',
      position: 'Software Development Engineer Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
      sourceLabel: 'LeetCode #3 — Longest Substring Without Repeating Characters',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'Essential sliding-window template recommended across Amazon OA prep guides.',
      leetcodeUrl: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
      leetcodeLabel: 'LC 3',
    },
    description: 'Given a string `s`, return the length of the longest contiguous substring containing **no duplicate characters**.',
    simpleExplanation:
      'Slide a stretchy window `[left, right]` across the string. Remember each character’s most recent index. When a character repeats inside the window, jump `left` right past its previous appearance!',
    examples: [{ input: 's = "abcabcbb"', output: '3', explanation: '"abc" has length 3.' }],
    constraints: ['0 <= len(s) <= 5 * 10^4'],
    functionName: 'length_of_longest_substring',
    starterCode: `def length_of_longest_substring(s: str) -> int:
    """Return length of longest substring without repeating characters."""
    # Your code here
    pass
`,
    hints: [
      'Maintain a sliding window `[left, right]` that always holds unique characters.',
      'Store `last_seen[ch] = index` in a dictionary.',
      'When `ch` was seen at `idx >= left`, jump `left = idx + 1`. Update `best = max(best, right - left + 1)`.',
    ],
    exampleWalkthrough:
      'In `"abba"`: `a`->0, `b`->1, second `b` jumps `left=2`. Second `a` was at 0 (`< left=2`), so `left` stays 2! Max = 2.',
    referenceSolution: `def length_of_longest_substring(s: str) -> int:
    last_seen: dict[str, int] = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1
        last_seen[ch] = right
        best = max(best, right - left + 1)
    return best
`,
    explanation: 'Tracking the last index lets `left` jump forward in O(1) without shrinking one character at a time.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(min(n, alphabet))',
    visibleTests: [
      { id: 'am4-v1', label: 'Classic abcabcbb', args: ['abcabcbb'], expected: 3, displayInput: '"abcabcbb"', displayExpected: '3' },
      { id: 'am4-v2', label: 'All identical', args: ['bbbbb'], expected: 1, displayInput: '"bbbbb"', displayExpected: '1' },
      { id: 'am4-v3', label: 'Boundary: empty string', args: [''], expected: 0, isBoundary: true, displayInput: '""', displayExpected: '0' },
    ],
    hiddenTests: [
      { id: 'am4-h1', label: 'pwwkew', args: ['pwwkew'], expected: 3, displayInput: '"pwwkew"', displayExpected: '3' },
      { id: 'am4-h2', label: 'No backtracking left bug (abba)', args: ['abba'], expected: 2, isBoundary: true, displayInput: '"abba"', displayExpected: '2' },
      { id: 'am4-h3', label: 'All unique', args: ['abcdef'], expected: 6, displayInput: '"abcdef"', displayExpected: '6' },
      { id: 'am4-h4', label: 'Spaces and symbols', args: ['a b!c a'], expected: 5, displayInput: '"a b!c a"', displayExpected: '5' },
      { id: 'am4-h5', label: 'Single space', args: [' '], expected: 1, isBoundary: true, displayInput: '" "', displayExpected: '1' },
    ],
    followUpQuestions: [
      { id: 'am4-f1', question: 'Why is `and last_seen[ch] >= left` essential on `"abba"`?', sampleGuidance: 'Without it, seeing the second `"a"` would move `left` backward to 1, re-including the duplicate `"b"`.', keywords: ['backward', 'left', 'abba'] },
      { id: 'am4-f2', question: 'What is the space complexity for ASCII strings?', sampleGuidance: 'O(1) bounded by the fixed 128-character ASCII alphabet.', keywords: ['ascii', '128', 'o(1)'] },
      { id: 'am4-f3', question: 'How would you return the actual substring rather than just its length?', sampleGuidance: 'Track `best_start = left` whenever `best` improves and return `s[best_start:best_start + best]`.', keywords: ['start', 'slice'] },
    ],
  },
  {
    id: 'amazon-two-sum',
    companyId: 'amazon',
    title: 'Two Sum',
    difficulty: 'Easy',
    topics: ['Hash Maps', 'Arrays'],
    estimatedMinutes: 10,
    sourceCategory: 'Role-related exercise',
    sourceMetadata: {
      company: 'Amazon',
      position: 'Software Development Engineer Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/two-sum/',
      sourceLabel: 'LeetCode #1 — Two Sum',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Role-related',
      recommendationReason: 'Warmup hash-map complement lookup problem ideal for checking environment readiness.',
      leetcodeUrl: 'https://leetcode.com/problems/two-sum/',
      leetcodeLabel: 'LC 1',
    },
    description:
      'Given an integer list `nums` and an integer `target`, return the **two distinct indices** `[i, j]` (`i < j`) whose values sum to `target`. Return `[]` if no pair exists.',
    simpleExplanation:
      'As you visit each number, compute its missing partner `target - num`. Check if you already stored that partner in a dictionary; if yes, you found your pair immediately!',
    examples: [{ input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]' }],
    constraints: ['0 <= len(nums) <= 10^5'],
    functionName: 'two_sum',
    starterCode: `def two_sum(nums: list[int], target: int) -> list[int]:
    """Return indices [i, j] with i < j where nums[i] + nums[j] == target, else []."""
    # Your code here
    pass
`,
    hints: [
      'A brute-force nested loop checks all pairs in O(n²).',
      'Trade O(n) space for O(n) time using a dictionary `{value: index}`.',
      'For each `i, num`, compute `need = target - num`. If `need` is in `seen`, return `[seen[need], i]`.',
    ],
    exampleWalkthrough:
      '`nums=[2,7,11], target=9`: `i=0, num=2`, store `{2:0}`. `i=1, num=7`, `need=2` is in `seen` -> return `[0, 1]`.',
    referenceSolution: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen: dict[int, int] = {}
    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i
    return []
`,
    explanation: 'Storing visited indices in a dictionary resolves each complement lookup in O(1) average time.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    visibleTests: [
      { id: 'am5-v1', label: 'Basic pair', args: [[2, 7, 11, 15], 9], expected: [0, 1], displayInput: '[2,7,11,15], target=9', displayExpected: '[0, 1]' },
      { id: 'am5-v2', label: 'Duplicate value pair', args: [[3, 3], 6], expected: [0, 1], displayInput: '[3,3], target=6', displayExpected: '[0, 1]' },
      { id: 'am5-v3', label: 'Boundary: no pair exists', args: [[1, 2, 3], 10], expected: [], isBoundary: true, displayInput: '[1,2,3], target=10', displayExpected: '[]' },
    ],
    hiddenTests: [
      { id: 'am5-h1', label: 'Empty input', args: [[], 0], expected: [], isBoundary: true, displayInput: '[], target=0', displayExpected: '[]' },
      { id: 'am5-h2', label: 'Negatives', args: [[-3, 4, 3, 90], 0], expected: [0, 2], displayInput: '[-3,4,3,90], target=0', displayExpected: '[0, 2]' },
      { id: 'am5-h3', label: 'Single element cannot pair with itself', args: [[5], 10], expected: [], isBoundary: true, displayInput: '[5], target=10', displayExpected: '[]' },
      { id: 'am5-h4', label: 'Pair at end', args: [[1, 4, 5, 8], 13], expected: [2, 3], displayInput: '[1,4,5,8], target=13', displayExpected: '[2, 3]' },
      { id: 'am5-h5', label: 'Zeros', args: [[0, 4, 3, 0], 0], expected: [0, 3], isBoundary: true, displayInput: '[0,4,3,0], target=0', displayExpected: '[0, 3]' },
    ],
    followUpQuestions: [
      { id: 'am5-f1', question: 'If the array were already sorted, how could you solve it in O(1) space?', sampleGuidance: 'Use left/right two pointers moving inward based on whether `nums[l] + nums[r]` is too small or too large.', keywords: ['two pointer', 'o(1)', 'sorted'] },
      { id: 'am5-f2', question: 'Why insert `seen[num] = i` AFTER checking `if need in seen:`?', sampleGuidance: 'To prevent reusing the exact same element twice when `num * 2 == target`.', keywords: ['same element', 'twice', 'reuse'] },
      { id: 'am5-f3', question: 'What is the time and space complexity?', sampleGuidance: 'O(n) average time and O(n) space.', keywords: ['o(n)'] },
    ],
  },
];
