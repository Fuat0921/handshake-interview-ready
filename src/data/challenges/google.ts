import type { CodingChallenge } from '../../types';

export const GOOGLE_CHALLENGES: CodingChallenge[] = [
  {
    id: 'google-find-duplicate',
    companyId: 'google',
    title: 'Find the Duplicate Number',
    difficulty: 'Medium',
    topics: ['Arrays', 'Linked Lists'],
    estimatedMinutes: 20,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'Google',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'United States / Global',
      sourceUrl: 'https://leetcode.com/problems/find-the-duplicate-number/',
      sourceLabel: 'LeetCode #287 — Find the Duplicate Number',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Directly reported',
      recommendationReason:
        'Classic array-as-linked-list cycle detection problem frequently referenced in Google early-career interviews for testing O(1) space reasoning.',
      leetcodeUrl: 'https://leetcode.com/problems/find-the-duplicate-number/',
      leetcodeLabel: 'LC 287',
    },
    description:
      'You are given a list `nums` containing `n + 1` integers where every integer lies in the range `[1, n]` inclusive. Exactly one value appears more than once (it may appear two or more times).\n\nReturn the repeated integer **without modifying the input list** and using only **O(1) extra space**.',
    simpleExplanation:
      'Imagine each number inside the list points to another index, like following treasure-map arrows. Because two slots point to the same index, the path must loop. Using two walkers (one slow, one fast) lets you find where the loop begins—and that index is the repeated number!',
    examples: [
      {
        input: 'nums = [1, 3, 4, 2, 2]',
        output: '2',
        explanation: 'The integer 2 appears twice while all values are in [1, 4].',
      },
      {
        input: 'nums = [3, 1, 3, 4, 2]',
        output: '3',
        explanation: 'The integer 3 is duplicated.',
      },
    ],
    constraints: [
      '1 <= n <= 10^5',
      'len(nums) == n + 1',
      '1 <= nums[i] <= n',
      'Exactly one integer value appears two or more times.',
      'Do not sort or mutate `nums` in place; aim for O(1) auxiliary space.',
    ],
    functionName: 'find_duplicate',
    starterCode: `def find_duplicate(nums: list[int]) -> int:
    """Return the single duplicated integer in [1, n] using O(1) extra space."""
    # Your code here
    pass
`,
    hints: [
      'Think of `nums` not just as numbers, but as a directed graph where index `i` points to index `nums[i]`.',
      'A duplicate value means two different indices point to the same next index, creating a cycle like in a Linked List.',
      'Apply Floyd’s Tortoise and Hare algorithm: move `slow = nums[slow]` and `fast = nums[nums[fast]]` until they meet, then reset one pointer to `nums[0]` and move both one step at a time.',
    ],
    exampleWalkthrough:
      'For `nums = [1, 3, 4, 2, 2]`: starting at index 0 -> 1 -> 3 -> 2 -> 4 -> 2 (cycle). Phase 1 finds a meeting point inside the cycle (value 2 -> 4 -> 2). Phase 2 resets `slow = nums[0]` (1) and steps both pointers together: `1 -> 3 -> 2` meets `4 -> 2` at `2`, which is the duplicate.',
    referenceSolution: `def find_duplicate(nums: list[int]) -> int:
    slow = nums[0]
    fast = nums[0]
    while True:
        slow = nums[slow]
        fast = nums[nums[fast]]
        if slow == fast:
            break

    slow = nums[0]
    while slow != fast:
        slow = nums[slow]
        fast = nums[fast]
    return slow
`,
    explanation:
      'Treating array values as next-index pointers turns the duplicate value into the entry node of a cycle. Floyd’s cycle-finding algorithm locates that entry node in two linear passes without modifying the array or allocating a hash set.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    visibleTests: [
      {
        id: 'g1-v1',
        label: 'Example 1: duplicate at end',
        args: [[1, 3, 4, 2, 2]],
        expected: 2,
        displayInput: '[1, 3, 4, 2, 2]',
        displayExpected: '2',
      },
      {
        id: 'g1-v2',
        label: 'Example 2: duplicate at index 0',
        args: [[3, 1, 3, 4, 2]],
        expected: 3,
        displayInput: '[3, 1, 3, 4, 2]',
        displayExpected: '3',
      },
      {
        id: 'g1-v3',
        label: 'Boundary: minimum length (n=1)',
        args: [[1, 1]],
        expected: 1,
        isBoundary: true,
        displayInput: '[1, 1]',
        displayExpected: '1',
      },
    ],
    hiddenTests: [
      {
        id: 'g1-h1',
        label: 'All elements equal to duplicate',
        args: [[3, 3, 3, 3, 3]],
        expected: 3,
        isBoundary: true,
        displayInput: '[3, 3, 3, 3, 3]',
        displayExpected: '3',
      },
      {
        id: 'g1-h2',
        label: 'Duplicate appears three times',
        args: [[2, 5, 9, 6, 9, 3, 8, 9, 7, 1]],
        expected: 9,
        displayInput: '[2, 5, 9, 6, 9, 3, 8, 9, 7, 1]',
        displayExpected: '9',
      },
      {
        id: 'g1-h3',
        label: 'Value 1 duplicated in larger array',
        args: [[1, 4, 2, 3, 1, 5]],
        expected: 1,
        displayInput: '[1, 4, 2, 3, 1, 5]',
        displayExpected: '1',
      },
      {
        id: 'g1-h4',
        label: 'Descending order with duplicate max',
        args: [[4, 4, 3, 2, 1]],
        expected: 4,
        isBoundary: true,
        displayInput: '[4, 4, 3, 2, 1]',
        displayExpected: '4',
      },
      {
        id: 'g1-h5',
        label: 'Size 10 sequential duplicate',
        args: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 6]],
        expected: 6,
        displayInput: '[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 6]',
        displayExpected: '6',
      },
    ],
    followUpQuestions: [
      {
        id: 'g1-f1',
        question: 'Can you explain why Floyd’s cycle detection guarantees we always land on the duplicate value?',
        sampleGuidance: 'Two different indices contain the duplicate value `d`, so node `d` has in-degree >= 2 and forms the exact cycle entrance. Index 0 is never pointed to because values start at 1.',
        keywords: ['in-degree', 'cycle', 'entrance', '0'],
      },
      {
        id: 'g1-f2',
        question: 'What is the time and space complexity of your solution?',
        sampleGuidance: 'O(n) time because both pointers traverse at most a constant multiple of `n` steps, and O(1) auxiliary space using only two integer pointers.',
        keywords: ['o(n)', 'o(1)', 'constant'],
      },
      {
        id: 'g1-f3',
        question: 'What happens if the input contains negative numbers or zero?',
        sampleGuidance: 'Indexing `nums[val]` would break because values must be valid indices in `[1, n]`. You would need to clarify constraints or fall back to a hash set / binary search on range.',
        keywords: ['index', 'hash', 'range', 'constraint'],
      },
    ],
  },
  {
    id: 'google-min-cost-disconnect-leaves',
    companyId: 'google',
    title: 'Minimum Cost to Disconnect Tree Leaves',
    difficulty: 'Medium',
    topics: ['Trees', 'Dynamic Programming', 'Recursion'],
    estimatedMinutes: 25,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'Google',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://leetcode.com/discuss/',
      sourceLabel: 'Public LeetCode Discuss — Google Tree Cut Cost reports',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Directly reported',
      recommendationReason:
        'Commonly reported Google SWE intern/phone-screen Tree DP exercise testing postorder recursion and optimal substructure.',
    },
    description:
      'You are given a rooted N-ary tree with `n` nodes labeled `0` to `n - 1` (root is `0`). The tree is represented by a list of weighted directed edges `[parent, child, cost]`, where every `cost` is a non-negative integer.\n\nA node is an **original leaf** if it has no children before any cuts are made. Return the **minimum total edge cost** required to cut edges so that every original leaf is disconnected from the root `0`. If the tree has only the root node (0 edges), return `0`.',
    simpleExplanation:
      'For every branch leaving a parent node, you have only two choices: snip that single wire right away (paying its cost), OR keep that wire and pay whatever minimum cost it takes to snip all leaves deeper down inside that child’s subtree. Pick whichever is cheaper!',
    examples: [
      {
        input: 'n = 3, edges = [[0, 1, 5], [0, 2, 3]]',
        output: '8',
        explanation: 'Both 1 and 2 are leaves, so both edges must be cut: 5 + 3 = 8.',
      },
      {
        input: 'n = 4, edges = [[0, 1, 4], [1, 2, 2], [1, 3, 1]]',
        output: '3',
        explanation: 'Cutting [1,2] (2) and [1,3] (1) costs 3, which is cheaper than cutting [0,1] (4).',
      },
    ],
    constraints: [
      '1 <= n <= 10^4',
      'len(edges) == n - 1',
      '0 <= cost <= 10^6',
      'Graph forms a valid tree rooted at node 0.',
    ],
    functionName: 'min_cost_disconnect_leaves',
    starterCode: `def min_cost_disconnect_leaves(n: int, edges: list[list[int]]) -> int:
    """Return the minimum total cost to disconnect all original leaves from root 0."""
    # Your code here
    pass
`,
    hints: [
      'Solve the problem bottom-up: a subtree only depends on its own children and the edge connecting it to its parent.',
      'Build an adjacency list mapping each parent node to `(child, weight)` pairs.',
      'For each child of `node`: if `child` is a leaf, you must pay `weight`; otherwise pay `min(weight, dfs(child))`. Sum across all children.',
    ],
    exampleWalkthrough:
      'For `n = 4, edges = [[0,1,4],[1,2,2],[1,3,1]]`: DFS at 2 returns leaf. DFS at 3 returns leaf. At node 1, both children are leaves, so subtree cost is `2 + 1 = 3`. Back at root 0, for edge `(0,1,4)` we pick `min(4, 3) = 3`.',
    referenceSolution: `def min_cost_disconnect_leaves(n: int, edges: list[list[int]]) -> int:
    if n <= 1 or not edges:
        return 0
    children: list[list[tuple[int, int]]] = [[] for _ in range(n)]
    for parent, child, weight in edges:
        children[parent].append((child, weight))

    # Iterative postorder or recursion to avoid stack depth issues on deep trees
    order = []
    stack = [0]
    while stack:
        node = stack.pop()
        order.append(node)
        for child, _ in children[node]:
            stack.append(child)

    dp = [0] * n
    for node in reversed(order):
        if not children[node]:
            dp[node] = float("inf")
        else:
            total = 0
            for child, weight in children[node]:
                total += min(weight, dp[child])
            dp[node] = total
    return int(dp[0])
`,
    explanation:
      'Assigning a leaf node a conceptual disconnect cost of infinity forces its parent to cut the incoming edge. For every internal node, each child branch contributes `min(edge_weight, dp[child])`. Processing nodes in reverse preorder avoids Python recursion limits on skewed trees.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    visibleTests: [
      {
        id: 'g2-v1',
        label: 'Example 1: root with two direct leaves',
        args: [3, [[0, 1, 5], [0, 2, 3]]],
        expected: 8,
        displayInput: 'n=3, edges=[[0,1,5],[0,2,3]]',
        displayExpected: '8',
      },
      {
        id: 'g2-v2',
        label: 'Example 2: cheaper to cut leaf edges',
        args: [4, [[0, 1, 4], [1, 2, 2], [1, 3, 1]]],
        expected: 3,
        displayInput: 'n=4, edges=[[0,1,4],[1,2,2],[1,3,1]]',
        displayExpected: '3',
      },
      {
        id: 'g2-v3',
        label: 'Boundary: single root node',
        args: [1, []],
        expected: 0,
        isBoundary: true,
        displayInput: 'n=1, edges=[]',
        displayExpected: '0',
      },
    ],
    hiddenTests: [
      {
        id: 'g2-h1',
        label: 'Cheaper to cut upper trunk edge',
        args: [4, [[0, 1, 2], [1, 2, 5], [1, 3, 7]]],
        expected: 2,
        displayInput: 'n=4, edges=[[0,1,2],[1,2,5],[1,3,7]]',
        displayExpected: '2',
      },
      {
        id: 'g2-h2',
        label: 'Multi-level mixed choice',
        args: [6, [[0, 1, 10], [0, 2, 6], [1, 3, 3], [1, 4, 4], [2, 5, 9]]],
        expected: 13,
        displayInput: 'n=6, edges=[[0,1,10],[0,2,6],[1,3,3],[1,4,4],[2,5,9]]',
        displayExpected: '13',
      },
      {
        id: 'g2-h3',
        label: 'Zero-cost edge shortcut',
        args: [5, [[0, 1, 0], [1, 2, 100], [1, 3, 200], [0, 4, 5]]],
        expected: 5,
        isBoundary: true,
        displayInput: 'n=5, edges=[[0,1,0],[1,2,100],[1,3,200],[0,4,5]]',
        displayExpected: '5',
      },
      {
        id: 'g2-h4',
        label: 'Linear chain picks minimum edge',
        args: [5, [[0, 1, 9], [1, 2, 3], [2, 3, 8], [3, 4, 4]]],
        expected: 3,
        isBoundary: true,
        displayInput: 'n=5, edges=[[0,1,9],[1,2,3],[2,3,8],[3,4,4]]',
        displayExpected: '3',
      },
      {
        id: 'g2-h5',
        label: 'Two nodes one edge',
        args: [2, [[0, 1, 42]]],
        expected: 42,
        isBoundary: true,
        displayInput: 'n=2, edges=[[0,1,42]]',
        displayExpected: '42',
      },
    ],
    followUpQuestions: [
      {
        id: 'g2-f1',
        question: 'How would your solution handle a deeply skewed tree with 50,000 nodes?',
        sampleGuidance: 'Recursive DFS in Python hits the default recursion limit (~1,000). Converting to an iterative postorder traversal with an explicit stack keeps it safe and O(n).',
        keywords: ['iterative', 'stack', 'recursion limit'],
      },
      {
        id: 'g2-f2',
        question: 'What if edge weights were allowed to be negative?',
        sampleGuidance: 'Taking `min(weight, dp[child])` would no longer be optimal because cutting additional negative-weight edges deeper in a subtree could lower total cost even further.',
        keywords: ['negative', 'optimal', 'greedy', 'min'],
      },
      {
        id: 'g2-f3',
        question: 'Can you explain the time and space complexity?',
        sampleGuidance: 'Every node and edge is visited once during tree construction and once during traversal, giving O(n) time and O(n) space.',
        keywords: ['o(n)'],
      },
    ],
  },
  {
    id: 'google-number-of-islands',
    companyId: 'google',
    title: 'Number of Islands',
    difficulty: 'Medium',
    topics: ['Graphs', 'Arrays', 'Recursion'],
    estimatedMinutes: 20,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'Google',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/number-of-islands/',
      sourceLabel: 'LeetCode #200 — Number of Islands',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason:
        'Core grid-graph connected components exercise widely used to practice BFS/DFS traversal for Google interviews.',
      leetcodeUrl: 'https://leetcode.com/problems/number-of-islands/',
      leetcodeLabel: 'LC 200',
    },
    description:
      'Given an `m x n` 2D grid of strings where `"1"` represents land and `"0"` represents water, count the number of distinct **islands**.\n\nAn island is formed by connecting adjacent land cells horizontally or vertically (not diagonally). Assume all edges outside the grid are water. Avoid mutating the caller’s input grid if you want clean functional behavior.',
    simpleExplanation:
      'Scan every square of the map. Whenever you step onto unvisited land, add 1 to your island count and immediately explore every connected land square (up, down, left, right) so you don’t count the same island twice.',
    examples: [
      {
        input: 'grid = [["1","1","0"],["1","0","0"],["0","0","1"]]',
        output: '2',
        explanation: 'There is one island in the top-left and one single-cell island in the bottom-right.',
      },
    ],
    constraints: [
      '0 <= m, n <= 300',
      'grid[i][j] is "0" or "1"',
      'Diagonal cells are NOT connected.',
    ],
    functionName: 'num_islands',
    starterCode: `def num_islands(grid: list[list[str]]) -> int:
    """Return the count of 4-directionally connected land islands."""
    # Your code here
    pass
`,
    hints: [
      'Every land cell `"1"` is a vertex in a graph; up/down/left/right neighbors that are `"1"` share an edge.',
      'Use a `visited` set (or boolean grid) together with a BFS `collections.deque` or iterative stack DFS.',
      'Loop over `(r, c)`. If `grid[r][c] == "1"` and not visited, increment `count` and run BFS/DFS to mark the entire connected component.',
    ],
    exampleWalkthrough:
      'Start scanning row 0: `(0,0)` is `"1"` and unvisited -> `count = 1`. BFS marks `(0,0), (0,1), (1,0)`. Later at `(2,2)`, it is `"1"` and unvisited -> `count = 2`. Result is `2`.',
    referenceSolution: `from collections import deque

def num_islands(grid: list[list[str]]) -> int:
    if not grid or not grid[0]:
        return 0
    rows, cols = len(grid), len(grid[0])
    visited = [[False] * cols for _ in range(rows)]
    islands = 0

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1" and not visited[r][c]:
                islands += 1
                queue = deque([(r, c)])
                visited[r][c] = True
                while queue:
                    cr, cc = queue.popleft()
                    for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        nr, nc = cr + dr, cc + dc
                        if (
                            0 <= nr < rows
                            and 0 <= nc < cols
                            and grid[nr][nc] == "1"
                            and not visited[nr][nc]
                        ):
                            visited[nr][nc] = True
                            queue.append((nr, nc))
    return islands
`,
    explanation:
      'Each connected component of `"1"` cells is discovered exactly once. Iterative BFS with a `visited` matrix avoids both mutating the input grid and overflowing the Python recursion stack on large grids.',
    timeComplexity: 'O(m * n)',
    spaceComplexity: 'O(m * n)',
    visibleTests: [
      {
        id: 'g3-v1',
        label: 'Two separate islands',
        args: [[['1', '1', '0'], ['1', '0', '0'], ['0', '0', '1']]],
        expected: 2,
        displayInput: '[["1","1","0"],["1","0","0"],["0","0","1"]]',
        displayExpected: '2',
      },
      {
        id: 'g3-v2',
        label: 'Single large island',
        args: [[['1', '1', '1'], ['0', '1', '0'], ['1', '1', '1']]],
        expected: 1,
        displayInput: '[["1","1","1"],["0","1","0"],["1","1","1"]]',
        displayExpected: '1',
      },
      {
        id: 'g3-v3',
        label: 'Boundary: empty grid',
        args: [[]],
        expected: 0,
        isBoundary: true,
        displayInput: '[]',
        displayExpected: '0',
      },
    ],
    hiddenTests: [
      {
        id: 'g3-h1',
        label: 'All water',
        args: [[['0', '0'], ['0', '0']]],
        expected: 0,
        isBoundary: true,
        displayInput: '[["0","0"],["0","0"]]',
        displayExpected: '0',
      },
      {
        id: 'g3-h2',
        label: 'Checkerboard (diagonals not connected)',
        args: [[['1', '0', '1'], ['0', '1', '0'], ['1', '0', '1']]],
        expected: 5,
        displayInput: '3x3 checkerboard',
        displayExpected: '5',
      },
      {
        id: 'g3-h3',
        label: 'Single row alternating',
        args: [[['1', '0', '1', '1', '0', '1']]],
        expected: 3,
        isBoundary: true,
        displayInput: '[["1","0","1","1","0","1"]]',
        displayExpected: '3',
      },
      {
        id: 'g3-h4',
        label: 'Single cell land',
        args: [[['1']]],
        expected: 1,
        isBoundary: true,
        displayInput: '[["1"]]',
        displayExpected: '1',
      },
      {
        id: 'g3-h5',
        label: 'Spiral single island',
        args: [[['1', '1', '1', '1'], ['0', '0', '0', '1'], ['1', '1', '0', '1'], ['1', '1', '1', '1']]],
        expected: 1,
        displayInput: '4x4 spiral grid',
        displayExpected: '1',
      },
    ],
    followUpQuestions: [
      {
        id: 'g3-f1',
        question: 'How would you reduce memory usage if modifying the input grid is permitted?',
        sampleGuidance: 'Sink visited land cells by changing `"1"` to `"0"` in place instead of maintaining a separate `visited` matrix. BFS queue worst-case space drops to O(min(m, n)).',
        keywords: ['in-place', 'mutate', 'min(m, n)', 'sink'],
      },
      {
        id: 'g3-f2',
        question: 'What is the time complexity and why?',
        sampleGuidance: 'O(m * n) because every cell is scanned once in the outer loop and pushed/popped from the queue at most once.',
        keywords: ['o(m * n)', 'o(mn)', 'once'],
      },
      {
        id: 'g3-f3',
        question: 'How would you handle a grid too large to fit in one machine’s memory?',
        sampleGuidance: 'Partition the grid into strips/tiles, find islands per tile with Union-Find (Disjoint Set Union), and union boundary cells shared between neighboring tiles.',
        keywords: ['union-find', 'dsu', 'partition', 'tile', 'stream'],
      },
    ],
  },
  {
    id: 'google-course-schedule',
    companyId: 'google',
    title: 'Course Schedule',
    difficulty: 'Medium',
    topics: ['Graphs', 'Hash Maps'],
    estimatedMinutes: 25,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'Google',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/course-schedule/',
      sourceLabel: 'LeetCode #207 — Course Schedule',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason:
        'Fundamental directed-graph cycle detection / topological sorting problem aligned with Google graph interview rounds.',
      leetcodeUrl: 'https://leetcode.com/problems/course-schedule/',
      leetcodeLabel: 'LC 207',
    },
    description:
      'There are `num_courses` labeled `0` through `num_courses - 1`. You are given a list `prerequisites` where each pair `[course, prereq]` means you must complete `prereq` before taking `course`.\n\nReturn `True` if it is possible to complete **all** courses, or `False` if a circular dependency makes it impossible.',
    simpleExplanation:
      'Think of courses with prerequisites like tasks waiting on each other. Start with every course that has zero prerequisites left. Each time you finish one, cross it off its dependent courses’ waiting lists. If you finish all courses, return True—otherwise there is a loop!',
    examples: [
      {
        input: 'num_courses = 2, prerequisites = [[1, 0]]',
        output: 'True',
        explanation: 'Take course 0 first, then course 1.',
      },
      {
        input: 'num_courses = 2, prerequisites = [[1, 0], [0, 1]]',
        output: 'False',
        explanation: 'Circular dependency between 0 and 1.',
      },
    ],
    constraints: [
      '0 <= num_courses <= 2000',
      '0 <= len(prerequisites) <= 5000',
      '0 <= course, prereq < num_courses',
    ],
    functionName: 'can_finish',
    starterCode: `def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:
    """Return True if all courses can be completed without cyclic prerequisites."""
    # Your code here
    pass
`,
    hints: [
      'Model courses as nodes and `[course, prereq]` as a directed edge `prereq -> course`.',
      'Track each node’s in-degree (number of prerequisites remaining) and use a queue (`collections.deque`) for Kahn’s topological sort.',
      'Push all nodes with in-degree 0 to the queue. Pop each node, decrement in-degrees of its neighbors, push any reaching 0, and finally verify `completed == num_courses`.',
    ],
    exampleWalkthrough:
      'For `num_courses = 4, prereqs = [[1,0],[2,0],[3,1],[3,2]]`: in-degrees are `[0, 1, 1, 2]`. Queue starts `[0]`. Finish `0` -> unlock `1, 2`. Finish `1` -> 3 becomes 1. Finish `2` -> unlock `3`. Finish `3`. Completed 4 == 4 -> `True`.',
    referenceSolution: `from collections import deque

def can_finish(num_courses: int, prerequisites: list[list[int]]) -> bool:
    if num_courses <= 1:
        return True
    adj: list[list[int]] = [[] for _ in range(num_courses)]
    indegree = [0] * num_courses

    for course, prereq in prerequisites:
        adj[prereq].append(course)
        indegree[course] += 1

    queue = deque(i for i in range(num_courses) if indegree[i] == 0)
    completed = 0

    while queue:
        curr = queue.popleft()
        completed += 1
        for nxt in adj[curr]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)

    return completed == num_courses
`,
    explanation:
      'A valid schedule exists if and only if the directed prerequisite graph is a DAG (contains no cycles). Kahn’s algorithm repeatedly removes zero-in-degree courses and counts how many can be taken.',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    visibleTests: [
      {
        id: 'g4-v1',
        label: 'Simple valid chain',
        args: [2, [[1, 0]]],
        expected: true,
        displayInput: '2, [[1, 0]]',
        displayExpected: 'True',
      },
      {
        id: 'g4-v2',
        label: 'Simple cycle',
        args: [2, [[1, 0], [0, 1]]],
        expected: false,
        displayInput: '2, [[1, 0], [0, 1]]',
        displayExpected: 'False',
      },
      {
        id: 'g4-v3',
        label: 'Boundary: no prerequisites',
        args: [3, []],
        expected: true,
        isBoundary: true,
        displayInput: '3, []',
        displayExpected: 'True',
      },
    ],
    hiddenTests: [
      {
        id: 'g4-h1',
        label: 'Diamond DAG',
        args: [4, [[1, 0], [2, 0], [3, 1], [3, 2]]],
        expected: true,
        displayInput: '4, [[1,0],[2,0],[3,1],[3,2]]',
        displayExpected: 'True',
      },
      {
        id: 'g4-h2',
        label: 'Self-loop prerequisite',
        args: [2, [[0, 0]]],
        expected: false,
        isBoundary: true,
        displayInput: '2, [[0, 0]]',
        displayExpected: 'False',
      },
      {
        id: 'g4-h3',
        label: 'Disconnected cycle component',
        args: [5, [[1, 0], [3, 2], [4, 3], [2, 4]]],
        expected: false,
        displayInput: '5 with cycle 2-3-4',
        displayExpected: 'False',
      },
      {
        id: 'g4-h4',
        label: 'Zero courses boundary',
        args: [0, []],
        expected: true,
        isBoundary: true,
        displayInput: '0, []',
        displayExpected: 'True',
      },
      {
        id: 'g4-h5',
        label: 'Duplicate prerequisite edges',
        args: [3, [[1, 0], [1, 0], [2, 1]]],
        expected: true,
        displayInput: '3, [[1,0],[1,0],[2,1]]',
        displayExpected: 'True',
      },
    ],
    followUpQuestions: [
      {
        id: 'g4-f1',
        question: 'How would you modify this to return an actual valid order to take the courses?',
        sampleGuidance: 'Append each popped node `curr` to a `result` list instead of just incrementing `completed`; return `result` if `len(result) == num_courses` else `[]`.',
        keywords: ['append', 'order', 'result', 'list'],
      },
      {
        id: 'g4-f2',
        question: 'What is the time and space complexity in terms of courses V and prerequisites E?',
        sampleGuidance: 'O(V + E) time and O(V + E) space for building the adjacency list, in-degree array, and processing each edge once.',
        keywords: ['v + e', 'v+e'],
      },
      {
        id: 'g4-f3',
        question: 'Can you solve this with DFS instead of BFS? What edge case do you need to watch for?',
        sampleGuidance: 'Yes, using 3-color states (unvisited, visiting/in-stack, visited). Seeing a node currently in the active recursion stack detects a cycle.',
        keywords: ['dfs', 'color', 'state', 'stack', 'visiting'],
      },
    ],
  },
  {
    id: 'google-max-path-sum',
    companyId: 'google',
    title: 'Binary Tree Maximum Path Sum',
    difficulty: 'Hard',
    topics: ['Trees', 'Recursion', 'Dynamic Programming'],
    estimatedMinutes: 30,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'Google',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/',
      sourceLabel: 'LeetCode #124 — Binary Tree Maximum Path Sum',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason:
        'High-signal tree recursion problem combining global optimum tracking with single-branch return values.',
      leetcodeUrl: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/',
      leetcodeLabel: 'LC 124',
    },
    description:
      'A **path** in a binary tree is a sequence of nodes where each pair of adjacent nodes has an edge. A node can appear in the path at most once, and the path does not need to pass through the root.\n\nThe tree is provided in **level-order array format** where `None` indicates an absent child. Return the **maximum possible sum** of any non-empty path.',
    simpleExplanation:
      'At every tree node, imagine two numbers: (1) the best "arch" path that bends through this node using both left and right arms (update your best answer!), and (2) the best single straight arm you can offer upward to this node’s parent. Ignore any arm whose sum is negative.',
    examples: [
      {
        input: 'values = [1, 2, 3]',
        output: '6',
        explanation: 'Optimal path is 2 -> 1 -> 3 with sum 6.',
      },
      {
        input: 'values = [-10, 9, 20, None, None, 15, 7]',
        output: '42',
        explanation: 'Optimal path is 15 -> 20 -> 7 with sum 42.',
      },
    ],
    constraints: [
      '1 <= number of nodes <= 3 * 10^4',
      '-1000 <= node.val <= 1000',
      'Paths must contain at least one node (important when all nodes are negative!).',
    ],
    functionName: 'max_path_sum',
    starterCode: `def max_path_sum(values: list[int | None]) -> int:
    """Given a binary tree in level-order array format, return the max non-empty path sum."""
    # Helper to build tree index children for complete-style level order is provided if desired.
    # You may parse \`values\` into TreeNode objects (skipping None children just like LeetCode).
    pass
`,
    hints: [
      'First build the binary tree from level-order `values` using a queue (`deque`), attaching non-`None` left/right children.',
      'Use postorder DFS so each node receives the best downward gain from its left and right subtrees.',
      'Clamp each child gain with `max(0, dfs(child))`. Update `best = max(best, node.val + left + right)` and return `node.val + max(left, right)`.',
    ],
    exampleWalkthrough:
      'For `[-10, 9, 20, None, None, 15, 7]`: leaves 9, 15, 7 give 9, 15, 7. Node 20 forms arch `15 + 20 + 7 = 42` (`best = 42`), returns `20 + 15 = 35` upward. Root -10 forms `-10 + 9 + 35 = 34` (< 42). Answer is `42`.',
    referenceSolution: `from collections import deque

def max_path_sum(values: list[int | None]) -> int:
    if not values or values[0] is None:
        return 0

    class Node:
        __slots__ = ("val", "left", "right")
        def __init__(self, val: int):
            self.val = val
            self.left = None
            self.right = None

    root = Node(values[0])
    queue = deque([root])
    idx = 1
    while queue and idx < len(values):
        curr = queue.popleft()
        if idx < len(values) and values[idx] is not None:
            curr.left = Node(values[idx])
            queue.append(curr.left)
        idx += 1
        if idx < len(values) and values[idx] is not None:
            curr.right = Node(values[idx])
            queue.append(curr.right)
        idx += 1

    best = root.val
    # Iterative postorder to avoid recursion depth limits
    stack = [(root, False)]
    gain: dict[int, int] = {}
    while stack:
        node, visited = stack.pop()
        if not node:
            continue
        if visited:
            left_gain = max(0, gain.get(id(node.left), 0)) if node.left else 0
            right_gain = max(0, gain.get(id(node.right), 0)) if node.right else 0
            best = max(best, node.val + left_gain + right_gain)
            gain[id(node)] = node.val + max(left_gain, right_gain)
        else:
            stack.append((node, True))
            if node.left:
                stack.append((node.left, False))
            if node.right:
                stack.append((node.right, False))

    return best
`,
    explanation:
      'Separating the **split path through a node** (updates global max) from the **single upward gain returned to parent** solves the problem in one O(n) pass. Clamping negative subtree gains to 0 lets us drop harmful branches cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    visibleTests: [
      {
        id: 'g5-v1',
        label: 'Example 1: small positive tree',
        args: [[1, 2, 3]],
        expected: 6,
        displayInput: '[1, 2, 3]',
        displayExpected: '6',
      },
      {
        id: 'g5-v2',
        label: 'Example 2: path avoids negative root',
        args: [[-10, 9, 20, null, null, 15, 7]],
        expected: 42,
        displayInput: '[-10, 9, 20, None, None, 15, 7]',
        displayExpected: '42',
      },
      {
        id: 'g5-v3',
        label: 'Boundary: single negative node',
        args: [[-3]],
        expected: -3,
        isBoundary: true,
        displayInput: '[-3]',
        displayExpected: '-3',
      },
    ],
    hiddenTests: [
      {
        id: 'g5-h1',
        label: 'All negative nodes picks largest single value',
        args: [[-5, -2, -8, -10, -1]],
        expected: -1,
        isBoundary: true,
        displayInput: '[-5, -2, -8, -10, -1]',
        displayExpected: '-1',
      },
      {
        id: 'g5-h2',
        label: 'Path bends inside left subtree',
        args: [[2, -1]],
        expected: 2,
        displayInput: '[2, -1]',
        displayExpected: '2',
      },
      {
        id: 'g5-h3',
        label: 'Mixed positive and negative chain',
        args: [[5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1]],
        expected: 48,
        displayInput: '[5, 4, 8, 11, None, 13, 4, ...]',
        displayExpected: '48',
      },
      {
        id: 'g5-h4',
        label: 'All zeros',
        args: [[0, 0, 0]],
        expected: 0,
        isBoundary: true,
        displayInput: '[0, 0, 0]',
        displayExpected: '0',
      },
      {
        id: 'g5-h5',
        label: 'Negative root connecting two strong positives',
        args: [[-1, 5, 6]],
        expected: 10,
        displayInput: '[-1, 5, 6]',
        displayExpected: '10',
      },
    ],
    followUpQuestions: [
      {
        id: 'g5-f1',
        question: 'Why must `best` be initialized to `root.val` (or `-inf`) instead of `0`?',
        sampleGuidance: 'If every node in the tree is negative (e.g., `[-3]`), initializing to `0` would wrongly return `0` representing an empty path instead of `-3`.',
        keywords: ['negative', 'empty', '0', 'inf'],
      },
      {
        id: 'g5-f2',
        question: 'Why can’t a node return `node.val + left_gain + right_gain` to its parent?',
        sampleGuidance: 'Because a valid path cannot branch/fork three ways. Returning both children upward would revisit the parent or split into a Y-shape instead of a simple path.',
        keywords: ['branch', 'fork', 'split', 'simple path'],
      },
      {
        id: 'g5-f3',
        question: 'What is the time and space complexity?',
        sampleGuidance: 'O(n) time to construct and traverse the tree once; O(n) space for the built tree nodes and traversal stack (or O(h) recursion stack if given node references directly).',
        keywords: ['o(n)', 'o(h)'],
      },
    ],
  },
];
