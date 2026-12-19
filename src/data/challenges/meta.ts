import type { CodingChallenge } from '../../types';

export const META_CHALLENGES: CodingChallenge[] = [
  {
    id: 'meta-valid-palindrome-ii',
    companyId: 'meta',
    title: 'Valid Palindrome II',
    difficulty: 'Easy',
    topics: ['Strings', 'Arrays'],
    estimatedMinutes: 15,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'Meta',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://leetcode.com/problems/valid-palindrome-ii/',
      sourceLabel: 'LeetCode #680 — Valid Palindrome II',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Directly reported',
      recommendationReason:
        'Frequently reported in Meta 45-minute technical screens as a fast two-pointer warmup with an edge-case twist.',
      leetcodeUrl: 'https://leetcode.com/problems/valid-palindrome-ii/',
      leetcodeLabel: 'LC 680',
    },
    description:
      'Given a string `s`, return `True` if it can become a **palindrome** after deleting **at most one** character.',
    simpleExplanation:
      'Walk inward from both ends. If the letters match, keep walking. The very first time they disagree, you get one rescue attempt: try skipping the left letter OR skipping the right letter, and check if either remaining slice is a palindrome.',
    examples: [
      { input: 's = "abca"', output: 'True', explanation: 'Delete "c" (or "b") to get "aba" / "aca".' },
      { input: 's = "abc"', output: 'False' },
    ],
    constraints: ['0 <= len(s) <= 10^5', 's consists of lowercase English letters.'],
    functionName: 'valid_palindrome_ii',
    starterCode: `def valid_palindrome_ii(s: str) -> bool:
    """Return True if s can be made a palindrome by removing at most one character."""
    # Your code here
    pass
`,
    hints: [
      'Start by checking from the outside inward just like a normal palindrome.',
      'Use two pointers `left` and `right` moving toward the center.',
      'On the first mismatch `s[left] != s[right]`, return `is_pal(left+1, right) or is_pal(left, right-1)`.',
    ],
    exampleWalkthrough:
      'For `"abca"`: `left=0 (a)` matches `right=3 (a)`. Next `left=1 (b) != right=2 (c)`. Test skip left: `"c"` (palindrome!) -> return `True`.',
    referenceSolution: `def valid_palindrome_ii(s: str) -> bool:
    def is_pal(l: int, r: int) -> bool:
        while l < r:
            if s[l] != s[r]:
                return False
            l += 1
            r -= 1
        return True

    l, r = 0, len(s) - 1
    while l < r:
        if s[l] != s[r]:
            return is_pal(l + 1, r) or is_pal(l, r - 1)
        l += 1
        r -= 1
    return True
`,
    explanation:
      'Checking both skip choices at the first mismatch works greedily because inner characters never interact with already-matched outer characters.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    visibleTests: [
      { id: 'me1-v1', label: 'Delete one char', args: ['abca'], expected: true, displayInput: '"abca"', displayExpected: 'True' },
      { id: 'me1-v2', label: 'Already palindrome', args: ['aba'], expected: true, displayInput: '"aba"', displayExpected: 'True' },
      { id: 'me1-v3', label: 'Cannot fix with 1 deletion', args: ['abc'], expected: false, displayInput: '"abc"', displayExpected: 'False' },
    ],
    hiddenTests: [
      { id: 'me1-h1', label: 'Boundary: empty string', args: [''], expected: true, isBoundary: true, displayInput: '""', displayExpected: 'True' },
      { id: 'me1-h2', label: 'Boundary: single char', args: ['a'], expected: true, isBoundary: true, displayInput: '"a"', displayExpected: 'True' },
      { id: 'me1-h3', label: 'Two distinct chars', args: ['ab'], expected: true, isBoundary: true, displayInput: '"ab"', displayExpected: 'True' },
      { id: 'me1-h4', label: 'Only right-skip succeeds', args: ['aguokepatgbnvfqmgmlcupuufxoohdfpgjdmysgvhmvffcnqxjjxqncffvmhvgsymdjgpfdhooxfuupuculmgmqfvnbgtapekouga'], expected: true, displayInput: 'long string needing right skip', displayExpected: 'True' },
      { id: 'me1-h5', label: 'Two mismatches required', args: ['abcdef'], expected: false, displayInput: '"abcdef"', displayExpected: 'False' },
    ],
    followUpQuestions: [
      {
        id: 'me1-f1',
        question: 'How would you generalize this to allow deleting at most `k` characters?',
        sampleGuidance: 'Use recursion with memoization (or DP) on `(l, r, remaining_k)`, branching on both deletions whenever `s[l] != s[r]`.',
        keywords: ['dp', 'memo', 'recursion', 'k'],
      },
      {
        id: 'me1-f2',
        question: 'Why do we avoid slicing `s[l+1:r+1] == s[l+1:r+1][::-1]` in a follow-up?',
        sampleGuidance: 'String slicing allocates extra O(n) memory; pointer-based helper `is_pal(l, r)` preserves O(1) space.',
        keywords: ['slice', 'o(1)', 'space'],
      },
      {
        id: 'me1-f3',
        question: 'What is the time complexity?',
        sampleGuidance: 'O(n) time — the main scan stops at the first mismatch and runs at most two linear scans over the remaining substring.',
        keywords: ['o(n)'],
      },
    ],
  },
  {
    id: 'meta-min-remove-parens',
    companyId: 'meta',
    title: 'Minimum Remove to Make Valid Parentheses',
    difficulty: 'Medium',
    topics: ['Strings', 'Hash Maps'],
    estimatedMinutes: 18,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'Meta',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'United States / Global',
      sourceUrl: 'https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/',
      sourceLabel: 'LeetCode #1249 — Minimum Remove to Make Valid Parentheses',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Directly reported',
      recommendationReason:
        'One of the most frequently discussed Meta coding interview questions testing clean stack index tracking.',
      leetcodeUrl: 'https://leetcode.com/problems/minimum-remove-to-make-valid-parentheses/',
      leetcodeLabel: 'LC 1249',
    },
    description:
      'Given a string `s` containing lowercase letters, `"("`, and `")"`, remove the **minimum number** of parentheses so that the resulting string is balanced and valid. Return a valid resulting string.\n\n*(Test cases use inputs where the minimum valid output is unique.)*',
    simpleExplanation:
      'Track the index of every unmatched `"("` on a stack. When you see a `")"` with an empty stack, mark it for deletion right away. At the end, mark any leftover `"("` indices on the stack for deletion, then rebuild the string without those indices.',
    examples: [
      { input: 's = "lee(t(c)o)de)"', output: '"lee(t(c)o)de"' },
      { input: 's = "))(("', output: '""' },
    ],
    constraints: ['0 <= len(s) <= 10^5'],
    functionName: 'min_remove_to_make_valid',
    starterCode: `def min_remove_to_make_valid(s: str) -> str:
    """Remove the fewest parentheses needed to make s balanced."""
    # Your code here
    pass
`,
    hints: [
      'Only unmatched `"("` and unmatched `")"` characters ever need to be removed.',
      'Use a stack storing **indices** of opening parentheses and a `remove` set.',
      'After one left-to-right pass, add any remaining stack indices to `remove`, then join all characters whose index is not in `remove`.',
    ],
    exampleWalkthrough:
      'For `"a)b(c)d"`: index 1 `)` has empty stack -> mark `remove={1}`. Index 3 `(` pushed; index 5 `)` pops it. Result: `"ab(c)d"`.',
    referenceSolution: `def min_remove_to_make_valid(s: str) -> str:
    stack: list[int] = []
    remove: set[int] = set()
    for i, ch in enumerate(s):
        if ch == "(":
            stack.append(i)
        elif ch == ")":
            if stack:
                stack.pop()
            else:
                remove.add(i)
    remove.update(stack)
    return "".join(ch for i, ch in enumerate(s) if i not in remove)
`,
    explanation:
      'Storing indices lets us pinpoint exact invalid parentheses in O(n) time without repeated string concatenation.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    visibleTests: [
      { id: 'me2-v1', label: 'Extra trailing closer', args: ['lee(t(c)o)de)'], expected: 'lee(t(c)o)de', displayInput: '"lee(t(c)o)de)"', displayExpected: '"lee(t(c)o)de"' },
      { id: 'me2-v2', label: 'Unmatched leading closer', args: ['a)b(c)d'], expected: 'ab(c)d', displayInput: '"a)b(c)d"', displayExpected: '"ab(c)d"' },
      { id: 'me2-v3', label: 'Boundary: all invalid', args: ['))(('], expected: '', isBoundary: true, displayInput: '"))(("', displayExpected: '""' },
    ],
    hiddenTests: [
      { id: 'me2-h1', label: 'Boundary: empty string', args: [''], expected: '', isBoundary: true, displayInput: '""', displayExpected: '""' },
      { id: 'me2-h2', label: 'Letters only', args: ['handshake'], expected: 'handshake', displayInput: '"handshake"', displayExpected: '"handshake"' },
      { id: 'me2-h3', label: 'Already balanced nested', args: ['((ab)(cd))'], expected: '((ab)(cd))', displayInput: '"((ab)(cd))"', displayExpected: '"((ab)(cd))"' },
      { id: 'me2-h4', label: 'Leading unmatched openers', args: ['(((hello)'], expected: '(hello)', displayInput: '"(((hello)"', displayExpected: '"(hello)"' },
      { id: 'me2-h5', label: 'Single closer', args: [')'], expected: '', isBoundary: true, displayInput: '")"', displayExpected: '""' },
    ],
    followUpQuestions: [
      { id: 'me2-f1', question: 'Can you solve this in two passes without using a stack?', sampleGuidance: 'Yes: pass 1 drops excess `)` using a balance counter; pass 2 sweeps right-to-left dropping excess `(`.', keywords: ['balance', 'counter', 'two pass'] },
      { id: 'me2-f2', question: 'Why is `"".join(...)` better than appending with `result += ch` inside a loop?', sampleGuidance: 'Python strings are immutable, so repeated concatenation in some implementations risks quadratic overhead; joining a list is guaranteed O(n).', keywords: ['immutable', 'o(n)', 'join'] },
      { id: 'me2-f3', question: 'What is the time and space complexity?', sampleGuidance: 'O(n) time and O(n) space.', keywords: ['o(n)'] },
    ],
  },
  {
    id: 'meta-subarray-sum-k',
    companyId: 'meta',
    title: 'Count Subarrays With Target Sum',
    difficulty: 'Medium',
    topics: ['Hash Maps', 'Arrays'],
    estimatedMinutes: 20,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'Meta',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/subarray-sum-equals-k/',
      sourceLabel: 'LeetCode #560 — Subarray Sum Equals K',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'Frequently paired with sliding-window follow-ups in Meta interviews.',
      leetcodeUrl: 'https://leetcode.com/problems/subarray-sum-equals-k/',
      leetcodeLabel: 'LC 560',
    },
    description:
      'Given an array of integers `nums` and an integer `target`, return the number of non-empty contiguous subarrays whose sum equals `target`.',
    simpleExplanation:
      'As you accumulate the running sum, store how many times each sum has occurred. Each time `running_sum - target` is already in your dictionary, you discovered that many valid subarrays ending here.',
    examples: [{ input: 'nums = [3, 4, 7, 2, -3, 1, 4, 2], target = 7', output: '4' }],
    constraints: ['0 <= len(nums) <= 2 * 10^4'],
    functionName: 'count_target_subarrays',
    starterCode: `def count_target_subarrays(nums: list[int], target: int) -> int:
    """Return the count of contiguous subarrays summing to target."""
    # Your code here
    pass
`,
    hints: [
      'Prefix sums turn any subarray sum query into a subtraction.',
      'Use a hash map counting seen prefix sums, initialized with `{0: 1}`.',
      'Accumulate `running += x`, add `counts.get(running - target, 0)`, then increment `counts[running]`.',
    ],
    exampleWalkthrough:
      'For `[1, 2, 1, 2], target = 3`: prefix sums are `1, 3, 4, 6`. Matches occur at `3 (0 seen)`, `4 (1 seen)`, `6 (3 seen)` -> 3 subarrays.',
    referenceSolution: `def count_target_subarrays(nums: list[int], target: int) -> int:
    counts: dict[int, int] = {0: 1}
    running = 0
    ans = 0
    for x in nums:
        running += x
        ans += counts.get(running - target, 0)
        counts[running] = counts.get(running, 0) + 1
    return ans
`,
    explanation: 'Prefix-sum hashing counts matching subarrays in a single O(n) pass even with negative numbers.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    visibleTests: [
      { id: 'me3-v1', label: 'Mixed negatives', args: [[3, 4, 7, 2, -3, 1, 4, 2], 7], expected: 4, displayInput: '[3,4,7,2,-3,1,4,2], 7', displayExpected: '4' },
      { id: 'me3-v2', label: 'Simple positives', args: [[1, 2, 1, 2], 3], expected: 3, displayInput: '[1,2,1,2], 3', displayExpected: '3' },
      { id: 'me3-v3', label: 'Boundary: empty array', args: [[], 5], expected: 0, isBoundary: true, displayInput: '[], 5', displayExpected: '0' },
    ],
    hiddenTests: [
      { id: 'me3-h1', label: 'Single zero matches 0', args: [[0], 0], expected: 1, isBoundary: true, displayInput: '[0], 0', displayExpected: '1' },
      { id: 'me3-h2', label: 'Four zeros', args: [[0, 0, 0, 0], 0], expected: 10, displayInput: '[0,0,0,0], 0', displayExpected: '10' },
      { id: 'me3-h3', label: 'Canceling pairs', args: [[5, -5, 5, -5], 0], expected: 4, displayInput: '[5,-5,5,-5], 0', displayExpected: '4' },
      { id: 'me3-h4', label: 'No matches', args: [[1, 2, 3], 100], expected: 0, displayInput: '[1,2,3], 100', displayExpected: '0' },
      { id: 'me3-h5', label: 'Whole array equals target', args: [[2, 3, 5], 10], expected: 1, displayInput: '[2,3,5], 10', displayExpected: '1' },
    ],
    followUpQuestions: [
      { id: 'me3-f1', question: 'What if the array contained only positive numbers and we only needed True/False whether one exists?', sampleGuidance: 'A sliding window reduces space from O(n) to O(1) while staying O(n) time.', keywords: ['sliding window', 'o(1)', 'positive'] },
      { id: 'me3-f2', question: 'What is the complexity?', sampleGuidance: 'O(n) time and O(n) space.', keywords: ['o(n)'] },
      { id: 'me3-f3', question: 'Why handle `{0: 1}` initially?', sampleGuidance: 'So subarrays starting at index 0 are counted when `running == target`.', keywords: ['index 0', 'start'] },
    ],
  },
  {
    id: 'meta-binary-tree-right-view',
    companyId: 'meta',
    title: 'Binary Tree Right Side View',
    difficulty: 'Medium',
    topics: ['Trees', 'Graphs'],
    estimatedMinutes: 18,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'Meta',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/binary-tree-right-side-view/',
      sourceLabel: 'LeetCode #199 — Binary Tree Right Side View',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'Frequently cited BFS level-order tree task in Meta intern loops.',
      leetcodeUrl: 'https://leetcode.com/problems/binary-tree-right-side-view/',
      leetcodeLabel: 'LC 199',
    },
    description:
      'Given a binary tree in level-order array format (`None` marks missing children), return the values of the nodes visible when standing on the **right side** of the tree, ordered from top to bottom.',
    simpleExplanation:
      'Walk the tree level by level from left to right. The very last node you see on each floor is the one sticking out furthest to the right!',
    examples: [{ input: 'values = [1, 2, 3, None, 5, None, 4]', output: '[1, 3, 4]' }],
    constraints: ['0 <= len(values) <= 10^4'],
    functionName: 'right_side_view',
    starterCode: `def right_side_view(values: list[int | None]) -> list[int]:
    """Return the rightmost visible node value at each depth of the binary tree."""
    # Your code here
    pass
`,
    hints: [
      'Reconstruct the binary tree from level-order `values` using a queue.',
      'Use BFS (`collections.deque`) processing one depth level at a time (`level_size = len(queue)`).',
      'When `i == level_size - 1`, append `node.val` to the result list.',
    ],
    exampleWalkthrough:
      'Level 0: `[1]` -> 1. Level 1: `[2, 3]` -> 3. Level 2: `[5, 4]` -> 4. Output: `[1, 3, 4]`.',
    referenceSolution: `from collections import deque

def right_side_view(values: list[int | None]) -> list[int]:
    if not values or values[0] is None:
        return []

    class Node:
        __slots__ = ("val", "left", "right")
        def __init__(self, val: int):
            self.val = val
            self.left = None
            self.right = None

    root = Node(values[0])
    build_q = deque([root])
    idx = 1
    while build_q and idx < len(values):
        curr = build_q.popleft()
        if idx < len(values) and values[idx] is not None:
            curr.left = Node(values[idx])
            build_q.append(curr.left)
        idx += 1
        if idx < len(values) and values[idx] is not None:
            curr.right = Node(values[idx])
            build_q.append(curr.right)
        idx += 1

    view: list[int] = []
    q = deque([root])
    while q:
        level_size = len(q)
        for i in range(level_size):
            node = q.popleft()
            if i == level_size - 1:
                view.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
    return view
`,
    explanation: 'BFS level-by-level traversal guarantees we visit each depth cleanly and record the rightmost element at every floor.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    visibleTests: [
      { id: 'me4-v1', label: 'Balanced tree', args: [[1, 2, 3, null, 5, null, 4]], expected: [1, 3, 4], displayInput: '[1,2,3,None,5,None,4]', displayExpected: '[1,3,4]' },
      { id: 'me4-v2', label: 'Left subtree deeper than right', args: [[1, 2, 3, 4]], expected: [1, 3, 4], displayInput: '[1,2,3,4]', displayExpected: '[1,3,4]' },
      { id: 'me4-v3', label: 'Boundary: empty tree', args: [[]], expected: [], isBoundary: true, displayInput: '[]', displayExpected: '[]' },
    ],
    hiddenTests: [
      { id: 'me4-h1', label: 'Single node', args: [[7]], expected: [7], isBoundary: true, displayInput: '[7]', displayExpected: '[7]' },
      { id: 'me4-h2', label: 'Right-only chain', args: [[1, null, 2, null, 3]], expected: [1, 2, 3], displayInput: '[1,None,2,None,3]', displayExpected: '[1,2,3]' },
      { id: 'me4-h3', label: 'Left-only chain', args: [[1, 2, null, 3]], expected: [1, 2, 3], displayInput: '[1,2,None,3]', displayExpected: '[1,2,3]' },
      { id: 'me4-h4', label: 'Negative node values', args: [[-1, -2, -3, -4, null]], expected: [-1, -3, -4], displayInput: '[-1,-2,-3,-4,None]', displayExpected: '[-1,-3,-4]' },
      { id: 'me4-h5', label: 'Null root', args: [[null]], expected: [], isBoundary: true, displayInput: '[None]', displayExpected: '[]' },
    ],
    followUpQuestions: [
      { id: 'me4-f1', question: 'Can you solve this using DFS instead of BFS?', sampleGuidance: 'Yes: traverse `right` before `left` and append `node.val` the first time `depth == len(view)`.', keywords: ['dfs', 'right first', 'depth'] },
      { id: 'me4-f2', question: 'What is the time and space complexity?', sampleGuidance: 'O(n) time; BFS queue uses O(w) where `w` is max tree width (up to n/2).', keywords: ['o(n)', 'width'] },
      { id: 'me4-f3', question: 'How would you extend it to return left view followed by right view?', sampleGuidance: 'Record both `i == 0` (left) and `i == level_size - 1` (right) on each BFS level.', keywords: ['i == 0', 'both'] },
    ],
  },
  {
    id: 'meta-move-zeroes',
    companyId: 'meta',
    title: 'Move Zeroes to End',
    difficulty: 'Easy',
    topics: ['Arrays'],
    estimatedMinutes: 10,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'Meta',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/move-zeroes/',
      sourceLabel: 'LeetCode #283 — Move Zeroes',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'Warmup in-place array partitioning question commonly paired in Meta screens.',
      leetcodeUrl: 'https://leetcode.com/problems/move-zeroes/',
      leetcodeLabel: 'LC 283',
    },
    description:
      'Given an integer list `nums`, move all `0`s to the **end** in-place while preserving the relative order of all non-zero elements. Return the mutated list.',
    simpleExplanation:
      'Keep a `write` bookmark for where the next non-zero belongs. Every time you spot a non-zero number, swap it into the `write` slot and bump `write` forward by 1.',
    examples: [{ input: 'nums = [0, 1, 0, 3, 12]', output: '[1, 3, 12, 0, 0]' }],
    constraints: ['0 <= len(nums) <= 10^4'],
    functionName: 'move_zeroes',
    starterCode: `def move_zeroes(nums: list[int]) -> list[int]:
    """Move all 0s to the end in-place while keeping non-zero order intact."""
    # Your code here
    return nums
`,
    hints: [
      'Use a slow/fast two-pointer pattern.',
      '`write` marks the next position for a non-zero element.',
      'Loop `read` from `0` to `len(nums)-1`: when `nums[read] != 0`, swap `nums[write]` and `nums[read]` and increment `write`.',
    ],
    exampleWalkthrough:
      '`[0,1,0,3]` -> swap idx 1 with 0 -> `[1,0,0,3]` -> swap idx 3 with 1 -> `[1,3,0,0]`.',
    referenceSolution: `def move_zeroes(nums: list[int]) -> list[int]:
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write], nums[read] = nums[read], nums[write]
            write += 1
    return nums
`,
    explanation: 'Swapping non-zeros forward in a single pass achieves O(n) time and O(1) space while keeping relative ordering stable.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    visibleTests: [
      { id: 'me5-v1', label: 'Mixed array', args: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0], displayInput: '[0, 1, 0, 3, 12]', displayExpected: '[1, 3, 12, 0, 0]' },
      { id: 'me5-v2', label: 'Single zero', args: [[0]], expected: [0], isBoundary: true, displayInput: '[0]', displayExpected: '[0]' },
      { id: 'me5-v3', label: 'Boundary: empty list', args: [[]], expected: [], isBoundary: true, displayInput: '[]', displayExpected: '[]' },
    ],
    hiddenTests: [
      { id: 'me5-h1', label: 'All zeros', args: [[0, 0, 0]], expected: [0, 0, 0], isBoundary: true, displayInput: '[0, 0, 0]', displayExpected: '[0, 0, 0]' },
      { id: 'me5-h2', label: 'No zeros', args: [[4, 2, 1]], expected: [4, 2, 1], displayInput: '[4, 2, 1]', displayExpected: '[4, 2, 1]' },
      { id: 'me5-h3', label: 'Zeros already at end', args: [[1, 2, 0, 0]], expected: [1, 2, 0, 0], displayInput: '[1, 2, 0, 0]', displayExpected: '[1, 2, 0, 0]' },
      { id: 'me5-h4', label: 'Negative numbers preserved', args: [[0, -1, 0, -5, 2]], expected: [-1, -5, 2, 0, 0], displayInput: '[0, -1, 0, -5, 2]', displayExpected: '[-1, -5, 2, 0, 0]' },
      { id: 'me5-h5', label: 'Zeros all at front', args: [[0, 0, 7, 8]], expected: [7, 8, 0, 0], displayInput: '[0, 0, 7, 8]', displayExpected: '[7, 8, 0, 0]' },
    ],
    followUpQuestions: [
      { id: 'me5-f1', question: 'How can you minimize unnecessary self-swaps when there are no leading zeros?', sampleGuidance: 'Add `if write != read:` before swapping.', keywords: ['write != read', 'self-swap'] },
      { id: 'me5-f2', question: 'What is the time and space complexity?', sampleGuidance: 'O(n) time and O(1) extra space.', keywords: ['o(n)', 'o(1)'] },
      { id: 'me5-f3', question: 'How would you move zeros to the *front* instead?', sampleGuidance: 'Scan backward from the right end with `write = len(nums) - 1`.', keywords: ['backward', 'right'] },
    ],
  },
];
