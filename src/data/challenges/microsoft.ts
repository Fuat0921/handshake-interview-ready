import type { CodingChallenge } from '../../types';

export const MICROSOFT_CHALLENGES: CodingChallenge[] = [
  {
    id: 'ms-valid-palindrome',
    companyId: 'microsoft',
    title: 'Alphanumeric Palindrome Check',
    difficulty: 'Easy',
    topics: ['Strings', 'Arrays'],
    estimatedMinutes: 12,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'Microsoft',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'United States / Global',
      sourceUrl: 'https://leetcode.com/problems/valid-palindrome/',
      sourceLabel: 'LeetCode #125 — Valid Palindrome',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'Frequently cited Microsoft warmup emphasizing clean edge-case checks and O(1) space.',
      leetcodeUrl: 'https://leetcode.com/problems/valid-palindrome/',
      leetcodeLabel: 'LC 125',
    },
    description:
      'Given a string `s`, return `True` if it reads the same forward and backward after converting uppercase letters to lowercase and ignoring all non-alphanumeric characters.',
    simpleExplanation:
      'Put one pointer at the start and one at the end. Skip punctuation and spaces, compare lowercase letters, and step inward until they meet!',
    examples: [{ input: 's = "A man, a plan, a canal: Panama"', output: 'True' }],
    constraints: ['0 <= len(s) <= 2 * 10^5'],
    functionName: 'is_palindrome',
    starterCode: `def is_palindrome(s: str) -> bool:
    """Check palindrome ignoring case and non-alphanumeric characters in O(1) space."""
    # Your code here
    pass
`,
    hints: [
      'Avoid allocating a brand-new filtered string if you want O(1) auxiliary space.',
      'Use two pointers `l = 0` and `r = len(s) - 1`.',
      'Advance `l` while `not s[l].isalnum()`, decrement `r` while `not s[r].isalnum()`, then compare `s[l].lower() == s[r].lower()`.',
    ],
    exampleWalkthrough:
      'For `"race a car"`: `r==r`, `a==a`, `c==c`, then `e != a` -> return `False`.',
    referenceSolution: `def is_palindrome(s: str) -> bool:
    l, r = 0, len(s) - 1
    while l < r:
        while l < r and not s[l].isalnum():
            l += 1
        while l < r and not s[r].isalnum():
            r -= 1
        if s[l].lower() != s[r].lower():
            return False
        l += 1
        r -= 1
    return True
`,
    explanation: 'Skipping non-alphanumeric characters in place avoids extra memory allocation and checks every character at most once.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    visibleTests: [
      { id: 'ms1-v1', label: 'Classic phrase', args: ['A man, a plan, a canal: Panama'], expected: true, displayInput: '"A man, a plan, a canal: Panama"', displayExpected: 'True' },
      { id: 'ms1-v2', label: 'Non-palindrome', args: ['race a car'], expected: false, displayInput: '"race a car"', displayExpected: 'False' },
      { id: 'ms1-v3', label: 'Boundary: punctuation only', args: ['   .,! '], expected: true, isBoundary: true, displayInput: '"   .,! "', displayExpected: 'True' },
    ],
    hiddenTests: [
      { id: 'ms1-h1', label: 'Empty string', args: [''], expected: true, isBoundary: true, displayInput: '""', displayExpected: 'True' },
      { id: 'ms1-h2', label: 'Alphanumeric mix false', args: ['0P'], expected: false, isBoundary: true, displayInput: '"0P"', displayExpected: 'False' },
      { id: 'ms1-h3', label: 'Digits palindrome', args: ['12321'], expected: true, displayInput: '"12321"', displayExpected: 'True' },
      { id: 'ms1-h4', label: 'Single char', args: ['X'], expected: true, isBoundary: true, displayInput: '"X"', displayExpected: 'True' },
      { id: 'ms1-h5', label: 'Mixed case with underscore', args: ['ab_a'], expected: true, displayInput: '"ab_a"', displayExpected: 'True' },
    ],
    followUpQuestions: [
      { id: 'ms1-f1', question: 'What is a common bug with `"0P"`?', sampleGuidance: 'Ignoring digits with `.isalpha()` instead of `.isalnum()` wrongly skips `"0"` and returns `True`.', keywords: ['isalnum', 'isalpha', 'digit'] },
      { id: 'ms1-f2', question: 'What is the time and space complexity?', sampleGuidance: 'O(n) time and O(1) space.', keywords: ['o(n)', 'o(1)'] },
      { id: 'ms1-f3', question: 'What unit tests would you add first?', sampleGuidance: 'Empty string, punctuation-only, digits+letters (`"0P"`), and mixed casing.', keywords: ['empty', 'punctuation', 'digit'] },
    ],
  },
  {
    id: 'ms-simplify-path',
    companyId: 'microsoft',
    title: 'Simplify Unix File Path',
    difficulty: 'Medium',
    topics: ['Strings', 'Arrays'],
    estimatedMinutes: 18,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'Microsoft',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/simplify-path/',
      sourceLabel: 'LeetCode #71 — Simplify Path',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'Clean string parsing and stack task representative of Microsoft systems/CLI rounds.',
      leetcodeUrl: 'https://leetcode.com/problems/simplify-path/',
      leetcodeLabel: 'LC 71',
    },
    description:
      'Given an absolute Unix-style file path string starting with `"/"`, convert it to its canonical simplified form:\n- `"."` means current directory (skip).\n- `".."` means parent directory (pop previous directory if any).\n- Repeated slashes `"///"` collapse to a single `"/"`.\n- No trailing slash unless the canonical path is root `"/"`.',
    simpleExplanation:
      'Split the path on `"/"`. Skip blanks and `"."`. Pop the last folder on `".."`. Push any real folder name onto a stack, then join them back with `"/"`.',
    examples: [{ input: 'path = "/home//foo/../bar/"', output: '"/home/bar"' }],
    constraints: ['1 <= len(path) <= 3000'],
    functionName: 'simplify_path',
    starterCode: `def simplify_path(path: str) -> str:
    """Return the canonical simplified Unix path."""
    # Your code here
    pass
`,
    hints: [
      '`path.split("/")` collapses repeated slashes into empty strings you can ignore.',
      'Use a stack (Python list) of active directory names.',
      'Skip `""` and `"."`; pop on `".."` if stack non-empty; otherwise push. Return `"/" + "/".join(stack)`.',
    ],
    exampleWalkthrough:
      '`"/a/./b/../../c/"` -> tokens `a`, `.`, `b`, `..`, `..`, `c` -> stack `["c"]` -> `"/c"`.',
    referenceSolution: `def simplify_path(path: str) -> str:
    stack: list[str] = []
    for part in path.split("/"):
        if part == "" or part == ".":
            continue
        if part == "..":
            if stack:
                stack.pop()
        else:
            stack.append(part)
    return "/" + "/".join(stack)
`,
    explanation: 'Treating directory segments as stack frames resolves parent navigation and redundant slashes cleanly in linear time.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    visibleTests: [
      { id: 'ms2-v1', label: 'Double slash and parent', args: ['/home//foo/../bar/'], expected: '/home/bar', displayInput: '"/home//foo/../bar/"', displayExpected: '"/home/bar"' },
      { id: 'ms2-v2', label: 'Parent past root', args: ['/../../'], expected: '/', isBoundary: true, displayInput: '"/../../"', displayExpected: '"/"' },
      { id: 'ms2-v3', label: 'Triple dots is valid folder name', args: ['/.../a/../b'], expected: '/.../b', displayInput: '"/.../a/../b"', displayExpected: '"/.../b"' },
    ],
    hiddenTests: [
      { id: 'ms2-h1', label: 'Root only', args: ['/'], expected: '/', isBoundary: true, displayInput: '"/"', displayExpected: '"/"' },
      { id: 'ms2-h2', label: 'Multiple slashes', args: ['////a////b////'], expected: '/a/b', displayInput: '"////a////b////"', displayExpected: '"/a/b"' },
      { id: 'ms2-h3', label: 'Hidden dotfile', args: ['/home/.config/..'], expected: '/home', displayInput: '"/home/.config/.."', displayExpected: '"/home"' },
      { id: 'ms2-h4', label: 'Current dir only', args: ['/././.'], expected: '/', isBoundary: true, displayInput: '"/././."', displayExpected: '"/"' },
      { id: 'ms2-h5', label: 'Dot prefix directory', args: ['/..hidden/file'], expected: '/..hidden/file', displayInput: '"/..hidden/file"', displayExpected: '"/..hidden/file"' },
    ],
    followUpQuestions: [
      { id: 'ms2-f1', question: 'How would you handle relative paths too?', sampleGuidance: 'Track whether `path.startswith("/")`. For relative paths, retain leading `".."` tokens when the stack is empty.', keywords: ['relative', 'startswith', 'retain'] },
      { id: 'ms2-f2', question: 'Why shouldn’t you simply check `part.startswith("..")`?', sampleGuidance: 'Names like `"... "` or `"..hidden"` are legitimate filenames/folders on Unix, not parent directory commands.', keywords: ['filename', 'hidden', 'exact'] },
      { id: 'ms2-f3', question: 'What is the time and space complexity?', sampleGuidance: 'O(n) time and O(n) space.', keywords: ['o(n)'] },
    ],
  },
  {
    id: 'ms-lca-bst',
    companyId: 'microsoft',
    title: 'Lowest Common Ancestor of a BST',
    difficulty: 'Medium',
    topics: ['Trees', 'Recursion'],
    estimatedMinutes: 18,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'Microsoft',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/',
      sourceLabel: 'LeetCode #235 — Lowest Common Ancestor of a BST',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'Classic BST ordering invariant question common in Microsoft intern interviews.',
      leetcodeUrl: 'https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/',
      leetcodeLabel: 'LC 235',
    },
    description:
      'Given a **Binary Search Tree** in level-order array format (`None` marks absent children) and two node values `p` and `q` guaranteed to exist in the tree (all values unique), return the value of their **lowest common ancestor (LCA)**.',
    simpleExplanation:
      'Start at the root. If both `p` and `q` are smaller, walk left. If both are larger, walk right. The very first node where they split (or equal one of them) is the LCA!',
    examples: [{ input: 'values = [6,2,8,0,4,7,9,None,None,3,5], p = 2, q = 8', output: '6' }],
    constraints: ['2 <= number of nodes <= 10^4', 'All BST node values are unique.'],
    functionName: 'lca_bst',
    starterCode: `def lca_bst(values: list[int | None], p: int, q: int) -> int:
    """Return the lowest common ancestor value of p and q in the BST."""
    # Your code here
    pass
`,
    hints: [
      'Because this is a Binary Search Tree, left subtree values < node.val < right subtree values.',
      'No recursion stack or hash map is needed once the tree is traversed.',
      'If `p < curr.val and q < curr.val`, move left; if both greater, move right; otherwise return `curr.val`.',
    ],
    exampleWalkthrough:
      'Root 6, `p=2, q=4`: both < 6 -> move to 2. Now `p=2 == curr.val` -> return `2`.',
    referenceSolution: `from collections import deque

def lca_bst(values: list[int | None], p: int, q: int) -> int:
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

    curr = root
    while curr:
        if p < curr.val and q < curr.val:
            curr = curr.left
        elif p > curr.val and q > curr.val:
            curr = curr.right
        else:
            return curr.val
    return root.val
`,
    explanation: 'Exploiting the BST invariant descends along a single root-to-LCA path in O(h) traversal time and O(1) extra space.',
    timeComplexity: 'O(h) traversal',
    spaceComplexity: 'O(1) traversal',
    visibleTests: [
      { id: 'ms3-v1', label: 'Split at root', args: [[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 2, 8], expected: 6, displayInput: 'BST, p=2, q=8', displayExpected: '6' },
      { id: 'ms3-v2', label: 'One node is ancestor of other', args: [[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 2, 4], expected: 2, displayInput: 'BST, p=2, q=4', displayExpected: '2' },
      { id: 'ms3-v3', label: 'Boundary: 2-node tree', args: [[2, 1], 2, 1], expected: 2, isBoundary: true, displayInput: '[2,1], p=2, q=1', displayExpected: '2' },
    ],
    hiddenTests: [
      { id: 'ms3-h1', label: 'Deep siblings', args: [[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 3, 5], expected: 4, displayInput: 'BST, p=3, q=5', displayExpected: '4' },
      { id: 'ms3-h2', label: 'Reversed p, q order', args: [[6, 2, 8, 0, 4, 7, 9, null, null, 3, 5], 9, 7], expected: 8, displayInput: 'BST, p=9, q=7', displayExpected: '8' },
      { id: 'ms3-h3', label: 'Negative keys', args: [[0, -5, 5, -10, -2], -10, -2], expected: -5, displayInput: 'negative BST', displayExpected: '-5' },
      { id: 'ms3-h4', label: 'Same node p == q', args: [[6, 2, 8], 8, 8], expected: 8, isBoundary: true, displayInput: '[6,2,8], p=8, q=8', displayExpected: '8' },
      { id: 'ms3-h5', label: 'Skewed BST', args: [[5, 4, null, 3, null, 2], 2, 4], expected: 4, displayInput: 'left-skewed BST', displayExpected: '4' },
    ],
    followUpQuestions: [
      { id: 'ms3-f1', question: 'What changes if the tree is a general Binary Tree (not a BST)?', sampleGuidance: 'You can no longer use value comparisons to prune halves; instead run a postorder DFS returning whichever node finds `p` or `q` (LC 236) in O(n) time.', keywords: ['dfs', 'postorder', 'o(n)'] },
      { id: 'ms3-f2', question: 'What if `p` or `q` might not exist in the tree?', sampleGuidance: 'Verify both values are present before returning the split node.', keywords: ['verify', 'exist', 'missing'] },
      { id: 'ms3-f3', question: 'What is the traversal complexity on a balanced vs skewed BST?', sampleGuidance: 'O(log n) on a balanced BST, O(n) worst-case on a skewed tree.', keywords: ['log n', 'skewed'] },
    ],
  },
  {
    id: 'ms-design-tic-tac-toe',
    companyId: 'microsoft',
    title: 'Design Tic-Tac-Toe Winner Checker',
    difficulty: 'Medium',
    topics: ['Arrays', 'Hash Maps'],
    estimatedMinutes: 20,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'Microsoft',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/design-tic-tac-toe/',
      sourceLabel: 'LeetCode #348 — Design Tic-Tac-Toe',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'OOP design classic frequently mentioned in Microsoft interviews for O(1) move tracking.',
      leetcodeUrl: 'https://leetcode.com/problems/design-tic-tac-toe/',
      leetcodeLabel: 'LC 348',
    },
    description:
      'On an `n x n` Tic-Tac-Toe board, process a sequence of moves `[row, col, player]` (`player` is `1` or `2`). Return a list of the winner after each move (`0` if no winner yet, `1` or `2` as soon as a player completes a full row, column, or diagonal). Aim for **O(1) time per move**!',
    simpleExplanation:
      'Instead of storing the whole board, keep a score counter for every row, column, and the two diagonals. Player 1 adds `+1`, Player 2 adds `-1`. The moment any counter hits `+n` or `-n`, that player wins!',
    examples: [{ input: 'n = 3, moves = [[0,0,1],[0,2,2],[2,2,1],[1,1,2],[2,0,1],[1,0,2],[2,1,1]]', output: '[0, 0, 0, 0, 0, 0, 1]' }],
    constraints: ['1 <= n <= 100', 'All moves are placed on empty valid cells.'],
    functionName: 'play_tic_tac_toe',
    starterCode: `def play_tic_tac_toe(n: int, moves: list[list[int]]) -> list[int]:
    """Process moves in O(1) per move and return winner (0, 1, or 2) after each move."""
    # Your code here
    pass
`,
    hints: [
      'A player wins iff they occupy all `n` cells of a row, column, main diagonal (`r == c`), or anti-diagonal (`r + c == n - 1`).',
      'Represent Player 1 as `+1` and Player 2 as `-1` in `rows[n]`, `cols[n]`, `diag`, and `anti_diag`.',
      'On each move, update the relevant counters and check if any `abs(counter) == n`.',
    ],
    exampleWalkthrough:
      'On `n=2`: `[0,0,1]` updates `rows[0]=1, cols[0]=1, diag=1` (0). `[1,1,1]` hits `diag=2 == n` -> player 1 wins!',
    referenceSolution: `def play_tic_tac_toe(n: int, moves: list[list[int]]) -> list[int]:
    rows = [0] * n
    cols = [0] * n
    diag = 0
    anti_diag = 0
    results: list[int] = []

    for r, c, player in moves:
        delta = 1 if player == 1 else -1
        rows[r] += delta
        cols[c] += delta
        if r == c:
            diag += delta
        if r + c == n - 1:
            anti_diag += delta

        if (
            abs(rows[r]) == n
            or abs(cols[c]) == n
            or abs(diag) == n
            or abs(anti_diag) == n
        ):
            results.append(player)
        else:
            results.append(0)
    return results
`,
    explanation: 'Tracking signed row/column/diagonal sums avoids scanning the grid, giving O(1) per move and O(n) total memory.',
    timeComplexity: 'O(m) total / O(1) per move',
    spaceComplexity: 'O(n)',
    visibleTests: [
      { id: 'ms4-v1', label: 'Player 1 wins bottom row', args: [3, [[0, 0, 1], [0, 2, 2], [2, 2, 1], [1, 1, 2], [2, 0, 1], [1, 0, 2], [2, 1, 1]]], expected: [0, 0, 0, 0, 0, 0, 1], displayInput: 'n=3, 7 moves', displayExpected: '[0,0,0,0,0,0,1]' },
      { id: 'ms4-v2', label: 'Boundary: 1x1 instant win', args: [1, [[0, 0, 2]]], expected: [2], isBoundary: true, displayInput: 'n=1, [[0,0,2]]', displayExpected: '[2]' },
      { id: 'ms4-v3', label: 'Main diagonal win', args: [2, [[0, 0, 1], [0, 1, 2], [1, 1, 1]]], expected: [0, 0, 1], displayInput: 'n=2, diag win', displayExpected: '[0,0,1]' },
    ],
    hiddenTests: [
      { id: 'ms4-h1', label: 'Empty moves', args: [3, []], expected: [], isBoundary: true, displayInput: 'n=3, []', displayExpected: '[]' },
      { id: 'ms4-h2', label: 'Anti-diagonal win player 2', args: [3, [[0, 2, 2], [1, 1, 2], [2, 0, 2]]], expected: [0, 0, 2], displayInput: 'anti-diag win', displayExpected: '[0,0,2]' },
      { id: 'ms4-h3', label: 'Column win player 2', args: [3, [[0, 1, 2], [1, 1, 2], [2, 1, 2]]], expected: [0, 0, 2], displayInput: 'column win', displayExpected: '[0,0,2]' },
      { id: 'ms4-h4', label: 'Blocked draw', args: [3, [[0, 0, 1], [0, 1, 2], [0, 2, 1], [1, 0, 1], [1, 1, 2], [1, 2, 1], [2, 0, 2], [2, 1, 1], [2, 2, 2]]], expected: [0, 0, 0, 0, 0, 0, 0, 0, 0], displayInput: 'full draw', displayExpected: 'all zeros' },
      { id: 'ms4-h5', label: 'Mixed center cell updates both diagonals', args: [3, [[0, 0, 1], [2, 2, 1], [1, 1, 1]]], expected: [0, 0, 1], displayInput: 'center completes diag', displayExpected: '[0,0,1]' },
    ],
    followUpQuestions: [
      { id: 'ms4-f1', question: 'Why does the signed `+1/-1` counter trick work cleanly?', sampleGuidance: 'Only if every cell in a line belongs to the same player can the sum reach `+n` or `-n`. Any mixed line strictly stays inside `(-n, n)`.', keywords: ['mixed', 'sum', '+n', '-n'] },
      { id: 'ms4-f2', question: 'How would you reject invalid moves (e.g. overwriting an occupied cell)?', sampleGuidance: 'Keep a `set` of occupied `(r, c)` tuples and check bounds `0 <= r, c < n` before applying updates.', keywords: ['occupied', 'set', 'bounds'] },
      { id: 'ms4-f3', question: 'How does space scale with board size `n`?', sampleGuidance: 'O(n) instead of O(n²).', keywords: ['o(n)'] },
    ],
  },
  {
    id: 'ms-climb-stairs',
    companyId: 'microsoft',
    title: 'Climbing Stairs (DP Optimization)',
    difficulty: 'Easy',
    topics: ['Dynamic Programming', 'Recursion'],
    estimatedMinutes: 12,
    sourceCategory: 'Role-related exercise',
    sourceMetadata: {
      company: 'Microsoft',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/climbing-stairs/',
      sourceLabel: 'LeetCode #70 — Climbing Stairs',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Role-related',
      recommendationReason: 'Approachable introduction to converting O(2^n) recursion into O(n) time / O(1) space DP.',
      leetcodeUrl: 'https://leetcode.com/problems/climbing-stairs/',
      leetcodeLabel: 'LC 70',
    },
    description: 'You are climbing a staircase with `n` steps. Each time you can climb either `1` or `2` steps. Return the number of distinct ways to reach the top.',
    simpleExplanation: 'To land on step `n`, you either hopped 1 step from `n-1` or 2 steps from `n-2`. So the ways add up just like Fibonacci numbers!',
    examples: [{ input: 'n = 3', output: '3', explanation: '1+1+1, 1+2, 2+1.' }],
    constraints: ['0 <= n <= 45'],
    functionName: 'climb_stairs',
    starterCode: `def climb_stairs(n: int) -> int:
    """Return distinct ways to reach step n taking 1 or 2 steps at a time."""
    # Your code here
    pass
`,
    hints: [
      '`ways(n) = ways(n - 1) + ways(n - 2)`.',
      'Only the previous two values are needed at any step.',
      'Loop from 2 to `n` updating `prev2, prev1 = prev1, prev2 + prev1`.',
    ],
    exampleWalkthrough: '`n=1 -> 1`, `n=2 -> 2`, `n=3 -> 3`, `n=4 -> 5`.',
    referenceSolution: `def climb_stairs(n: int) -> int:
    if n <= 1:
        return 1
    prev2, prev1 = 1, 1
    for _ in range(2, n + 1):
        prev2, prev1 = prev1, prev2 + prev1
    return prev1
`,
    explanation: 'Rolling two variables computes the recurrence bottom-up in O(n) time and O(1) space.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    visibleTests: [
      { id: 'ms5-v1', label: 'n = 2', args: [2], expected: 2, displayInput: '2', displayExpected: '2' },
      { id: 'ms5-v2', label: 'n = 3', args: [3], expected: 3, displayInput: '3', displayExpected: '3' },
      { id: 'ms5-v3', label: 'Boundary: n = 0', args: [0], expected: 1, isBoundary: true, displayInput: '0', displayExpected: '1' },
    ],
    hiddenTests: [
      { id: 'ms5-h1', label: 'n = 1', args: [1], expected: 1, isBoundary: true, displayInput: '1', displayExpected: '1' },
      { id: 'ms5-h2', label: 'n = 5', args: [5], expected: 8, displayInput: '5', displayExpected: '8' },
      { id: 'ms5-h3', label: 'n = 10', args: [10], expected: 89, displayInput: '10', displayExpected: '89' },
      { id: 'ms5-h4', label: 'n = 20', args: [20], expected: 10946, displayInput: '20', displayExpected: '10946' },
      { id: 'ms5-h5', label: 'n = 30', args: [30], expected: 1346269, displayInput: '30', displayExpected: '1346269' },
    ],
    followUpQuestions: [
      { id: 'ms5-f1', question: 'Why does naive recursion time out for `n = 45`?', sampleGuidance: 'It recomputes overlapping subproblems exponentially in O(2^n) time.', keywords: ['exponential', 'overlapping', '2^n'] },
      { id: 'ms5-f2', question: 'How would you handle step sizes `{1, 2, 3}`?', sampleGuidance: 'Keep three rolling variables (or a DP array summing the last three entries).', keywords: ['three', 'last 3', 'dp'] },
      { id: 'ms5-f3', question: 'What is the time and space complexity?', sampleGuidance: 'O(n) time and O(1) space.', keywords: ['o(n)', 'o(1)'] },
    ],
  },
];
