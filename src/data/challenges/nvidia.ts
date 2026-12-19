import type { CodingChallenge } from '../../types';

export const NVIDIA_CHALLENGES: CodingChallenge[] = [
  {
    id: 'nvidia-sort-colors',
    companyId: 'nvidia',
    title: 'Sort Colors',
    difficulty: 'Medium',
    topics: ['Arrays', 'Sorting'],
    estimatedMinutes: 18,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'NVIDIA',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://leetcode.com/problems/sort-colors/',
      sourceLabel: 'LeetCode #75 — Sort Colors',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Directly reported',
      recommendationReason:
        'Classic single-pass in-place partitioning task aligned with NVIDIA’s emphasis on zero-allocation efficiency.',
      leetcodeUrl: 'https://leetcode.com/problems/sort-colors/',
      leetcodeLabel: 'LC 75',
    },
    description:
      'Given a list `nums` containing only the integers `0`, `1`, and `2`, sort them **in-place** in a **single pass** using **O(1) extra space** (without calling `sort()` or `sorted()`), and return the sorted list.',
    simpleExplanation:
      'Keep three markers: `low` guards the end of the 0s region on the left, `high` guards the start of the 2s region on the right, and `mid` scans across. Swap 0s left, swap 2s right, and leave 1s right in the middle!',
    examples: [
      { input: 'nums = [2, 0, 2, 1, 1, 0]', output: '[0, 0, 1, 1, 2, 2]' },
    ],
    constraints: ['0 <= len(nums) <= 300', 'nums[i] is in {0, 1, 2}'],
    functionName: 'sort_colors',
    starterCode: `def sort_colors(nums: list[int]) -> list[int]:
    """Sort an array of 0s, 1s, and 2s in-place in one pass (O(1) space)."""
    # Your code here
    return nums
`,
    hints: [
      'This is Dijkstra’s Dutch National Flag 3-way partitioning problem.',
      'Use three index pointers: `low = 0`, `mid = 0`, and `high = len(nums) - 1`.',
      'While `mid <= high`: if `0`, swap with `low` and advance both `low, mid`; if `1`, advance `mid`; if `2`, swap with `high` and decrement `high` (do NOT advance `mid` yet!).',
    ],
    exampleWalkthrough:
      'For `[2,0,1]`: `mid=0` sees `2`, swaps with `high=2` -> `[1,0,2]`, `high=1`. `mid=0` sees `1`, `mid=1`. `mid=1` sees `0`, swaps with `low=0` -> `[0,1,2]`, `low=1, mid=2`. Done.',
    referenceSolution: `def sort_colors(nums: list[int]) -> list[int]:
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 1:
            mid += 1
        else:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1
    return nums
`,
    explanation:
      'Maintaining the loop invariant that `[0..low-1]` are all 0s, `[low..mid-1]` are all 1s, and `[high+1..n-1]` are all 2s guarantees a correct single-pass sort in O(n) time and O(1) space.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    visibleTests: [
      {
        id: 'n1-v1',
        label: 'Mixed 0, 1, 2',
        args: [[2, 0, 2, 1, 1, 0]],
        expected: [0, 0, 1, 1, 2, 2],
        displayInput: '[2, 0, 2, 1, 1, 0]',
        displayExpected: '[0, 0, 1, 1, 2, 2]',
      },
      {
        id: 'n1-v2',
        label: 'Reverse single trio',
        args: [[2, 0, 1]],
        expected: [0, 1, 2],
        displayInput: '[2, 0, 1]',
        displayExpected: '[0, 1, 2]',
      },
      {
        id: 'n1-v3',
        label: 'Boundary: empty list',
        args: [[]],
        expected: [],
        isBoundary: true,
        displayInput: '[]',
        displayExpected: '[]',
      },
    ],
    hiddenTests: [
      {
        id: 'n1-h1',
        label: 'All 2s',
        args: [[2, 2, 2, 2]],
        expected: [2, 2, 2, 2],
        isBoundary: true,
        displayInput: '[2, 2, 2, 2]',
        displayExpected: '[2, 2, 2, 2]',
      },
      {
        id: 'n1-h2',
        label: 'All 0s',
        args: [[0, 0, 0]],
        expected: [0, 0, 0],
        isBoundary: true,
        displayInput: '[0, 0, 0]',
        displayExpected: '[0, 0, 0]',
      },
      {
        id: 'n1-h3',
        label: 'Already sorted',
        args: [[0, 0, 1, 1, 2, 2]],
        expected: [0, 0, 1, 1, 2, 2],
        displayInput: '[0, 0, 1, 1, 2, 2]',
        displayExpected: '[0, 0, 1, 1, 2, 2]',
      },
      {
        id: 'n1-h4',
        label: 'Strictly reverse sorted',
        args: [[2, 2, 1, 1, 0, 0]],
        expected: [0, 0, 1, 1, 2, 2],
        displayInput: '[2, 2, 1, 1, 0, 0]',
        displayExpected: '[0, 0, 1, 1, 2, 2]',
      },
      {
        id: 'n1-h5',
        label: 'Single element',
        args: [[1]],
        expected: [1],
        isBoundary: true,
        displayInput: '[1]',
        displayExpected: '[1]',
      },
    ],
    followUpQuestions: [
      {
        id: 'n1-f1',
        question: 'Why must you NOT increment `mid` after swapping `nums[mid]` with `nums[high]`?',
        sampleGuidance: 'The element swapped in from `high` came from the uninspected region—it could be a `0`, `1`, or `2`, so `mid` must inspect it on the next iteration.',
        keywords: ['uninspected', 'unknown', 'inspect', '0'],
      },
      {
        id: 'n1-f2',
        question: 'How does single-pass partitioning compare with two-pass counting sort?',
        sampleGuidance: 'Both are O(n) time and O(1) space. Counting sort writes values cleanly (friendly to branch predictors), while Dutch National Flag finishes in one pass and generalizes to objects carrying payloads.',
        keywords: ['counting', 'branch', 'payload', 'one pass'],
      },
      {
        id: 'n1-f3',
        question: 'What happens if the array contains unexpected values like `3`?',
        sampleGuidance: 'The `else` branch would wrongly treat `3` as `2`. Adding explicit validation (`if val not in (0, 1, 2)`) guards against corrupt input.',
        keywords: ['else', 'validate', 'error'],
      },
    ],
  },
  {
    id: 'nvidia-delete-duplicate-folders',
    companyId: 'nvidia',
    title: 'Delete Duplicate Folders in System',
    difficulty: 'Hard',
    topics: ['Trees', 'Hash Maps', 'Strings'],
    estimatedMinutes: 35,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'NVIDIA',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://leetcode.com/problems/delete-duplicate-folders-in-system/',
      sourceLabel: 'LeetCode #1948 — Delete Duplicate Folders in System',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Directly reported',
      recommendationReason:
        'Advanced trie serialization and structural deduplication problem referenced in NVIDIA SWE interviews.',
      leetcodeUrl: 'https://leetcode.com/problems/delete-duplicate-folders-in-system/',
      leetcodeLabel: 'LC 1948',
    },
    description:
      'You are given a list of folder `paths`, where each path like `["a", "b", "c"]` represents folder `c` nested inside `b` inside `a`. Two folders are **duplicate** if they contain the **exact same non-empty set of subfolder names and nested subfolder structure**.\n\nDelete every duplicate folder **and all of its subfolders**, then return the remaining folder paths in any order. Empty leaf folders are never considered duplicates of each other.',
    simpleExplanation:
      'Build a tree of all folders. Then label every non-empty folder with a canonical text signature describing everything inside it (sorted alphabetically). Count how often each signature appears—any folder whose signature shows up 2+ times gets pruned along with its children!',
    examples: [
      {
        input: 'paths = [["a"],["c"],["d"],["a","b"],["c","b"],["d","a"]]',
        output: '[["d"],["d","a"]]',
        explanation: 'Both ["a"] and ["c"] contain the exact same non-empty subfolder structure {b}, so both and their children are removed.',
      },
    ],
    constraints: [
      '0 <= len(paths) <= 2000',
      'Folder names contain lowercase English letters.',
      'All input paths are distinct.',
    ],
    functionName: 'delete_duplicate_folders',
    starterCode: `def delete_duplicate_folders(paths: list[list[str]]) -> list[list[str]]:
    """Remove all folders with duplicate non-empty subfolder structures and return remaining paths."""
    # Your code here
    pass
`,
    hints: [
      'Model the directory tree with a Trie where each node maps folder name -> child node.',
      'Serialize each node’s **children** in sorted key order during a postorder traversal and count signatures in a hash map.',
      'Do not mark empty folders (signature `""`). In a second DFS pass, skip any node whose signature count is > 1 and collect every other non-root path.',
    ],
    exampleWalkthrough:
      'For `[["a"],["c"],["d"],["a","b"],["c","b"],["d","a"]]`: node `a` has child signature `b()` and node `c` has child signature `b()` -> frequency is 2, both pruned! Node `d` has signature `a()` -> frequency 1 -> kept, yielding `[["d"], ["d","a"]]`.',
    referenceSolution: `from collections import Counter

def delete_duplicate_folders(paths: list[list[str]]) -> list[list[str]]:
    if not paths:
        return []

    class TrieNode:
        __slots__ = ("children", "sig")
        def __init__(self):
            self.children: dict[str, TrieNode] = {}
            self.sig: str = ""

    root = TrieNode()
    for path in paths:
        node = root
        for name in path:
            if name not in node.children:
                node.children[name] = TrieNode()
            node = node.children[name]

    freq: Counter[str] = Counter()

    def serialize(node: TrieNode) -> str:
        if not node.children:
            return ""
        parts = []
        for name in sorted(node.children.keys()):
            child_sig = serialize(node.children[name])
            parts.append(f"{name}({child_sig})")
        node.sig = "".join(parts)
        freq[node.sig] += 1
        return node.sig

    serialize(root)

    result: list[list[str]] = []
    current_path: list[str] = []

    def collect(node: TrieNode) -> None:
        for name, child in node.children.items():
            if child.sig and freq[child.sig] > 1:
                continue
            current_path.append(name)
            result.append(list(current_path))
            collect(child)
            current_path.pop()

    collect(root)
    return result
`,
    explanation:
      'Building a Trie normalizes shared prefixes. Wrapping each child subtree in parentheses sorted by folder name guarantees a collision-free structural signature. Empty folders keep signature `""` so leaf folders are never falsely flagged as duplicates.',
    timeComplexity: 'O(N * L log C)',
    spaceComplexity: 'O(N * L)',
    comparisonMode: 'unordered_string_lists',
    visibleTests: [
      {
        id: 'n2-v1',
        label: 'Example 1: duplicate {b} subtrees removed',
        args: [[['a'], ['c'], ['d'], ['a', 'b'], ['c', 'b'], ['d', 'a']]],
        expected: [['d'], ['d', 'a']],
        displayInput: '[["a"],["c"],["d"],["a","b"],["c","b"],["d","a"]]',
        displayExpected: '[["d"],["d","a"]]',
      },
      {
        id: 'n2-v2',
        label: 'Leaf folders are not duplicates',
        args: [[['a'], ['b'], ['c']]],
        expected: [['a'], ['b'], ['c']],
        displayInput: '[["a"],["b"],["c"]]',
        displayExpected: '[["a"],["b"],["c"]]',
      },
      {
        id: 'n2-v3',
        label: 'Boundary: empty paths list',
        args: [[]],
        expected: [],
        isBoundary: true,
        displayInput: '[]',
        displayExpected: '[]',
      },
    ],
    hiddenTests: [
      {
        id: 'n2-h1',
        label: 'Nested duplicate chains inside different roots',
        args: [[['a'], ['a', 'c'], ['a', 'c', 'd'], ['b'], ['b', 'c'], ['b', 'c', 'd']]],
        expected: [],
        displayInput: 'a/c/d duplicates b/c/d',
        displayExpected: '[]',
      },
      {
        id: 'n2-h2',
        label: 'No duplicates at all',
        args: [[['a'], ['a', 'x'], ['b'], ['b', 'y']]],
        expected: [['a'], ['a', 'x'], ['b'], ['b', 'y']],
        displayInput: 'distinct subtrees',
        displayExpected: 'all 4 paths kept',
      },
      {
        id: 'n2-h3',
        label: 'Three identical parent structures',
        args: [[['x'], ['x', 'z'], ['y'], ['y', 'z'], ['w'], ['w', 'z'], ['keep']]],
        expected: [['keep']],
        displayInput: 'x, y, w all contain z',
        displayExpected: '[["keep"]]',
      },
      {
        id: 'n2-h4',
        label: 'Child name order independence',
        args: [[['a'], ['a', 'y'], ['a', 'x'], ['b'], ['b', 'x'], ['b', 'y'], ['c']]],
        expected: [['c']],
        displayInput: 'a/{y,x} equals b/{x,y}',
        displayExpected: '[["c"]]',
      },
      {
        id: 'n2-h5',
        label: 'Single folder boundary',
        args: [[['solo']]],
        expected: [['solo']],
        isBoundary: true,
        displayInput: '[["solo"]]',
        displayExpected: '[["solo"]]',
      },
    ],
    followUpQuestions: [
      {
        id: 'n2-f1',
        question: 'Why must children be sorted before building the serialization string?',
        sampleGuidance: 'Two folders with identical subfolders inserted in different input orders must produce the exact same signature string.',
        keywords: ['order', 'canonical', 'same signature'],
      },
      {
        id: 'n2-f2',
        question: 'Why do we wrap each child’s subtree in parentheses `name(child_sig)`?',
        sampleGuidance: 'Delimiters prevent structural collisions—for example, distinguishing a single nested folder `a -> b` from two sibling folders `a` and `b`.',
        keywords: ['collision', 'delimiter', 'ambiguous'],
      },
      {
        id: 'n2-f3',
        question: 'How would you avoid large string concatenation overhead for very deep file systems?',
        sampleGuidance: 'Assign each unique `(sorted tuple of (name, child_id))` an incremental integer ID (hash-consing) instead of storing full serialized strings at every node.',
        keywords: ['hash', 'integer', 'id', 'intern'],
      },
    ],
  },
  {
    id: 'nvidia-palindromic-substrings',
    companyId: 'nvidia',
    title: 'Palindromic Substrings',
    difficulty: 'Medium',
    topics: ['Strings', 'Dynamic Programming'],
    estimatedMinutes: 18,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'NVIDIA',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://leetcode.com/problems/palindromic-substrings/',
      sourceLabel: 'LeetCode #647 — Palindromic Substrings',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Directly reported',
      recommendationReason:
        'Memory-efficient expand-around-center string problem highlighting O(1) space trade-offs over O(n²) DP tables.',
      leetcodeUrl: 'https://leetcode.com/problems/palindromic-substrings/',
      leetcodeLabel: 'LC 647',
    },
    description:
      'Given a string `s`, return the total number of **palindromic substrings** in `s`. A substring is a contiguous sequence of characters within the string; substrings with identical letters at different start/end indices are counted separately.',
    simpleExplanation:
      'Every palindrome grows outward from a center. For each position in the string, test both a single-character center (odd lengths like `"aba"`) and a two-character gap center (even lengths like `"abba"`), expanding left and right while letters match.',
    examples: [
      { input: 's = "abc"', output: '3', explanation: '"a", "b", "c".' },
      { input: 's = "aaa"', output: '6', explanation: '"a", "a", "a", "aa", "aa", "aaa".' },
    ],
    constraints: ['0 <= len(s) <= 1000', 's consists of lowercase English letters.'],
    functionName: 'count_substrings',
    starterCode: `def count_substrings(s: str) -> int:
    """Count all palindromic substrings using O(1) extra space."""
    # Your code here
    pass
`,
    hints: [
      'A naive O(n³) check wastes work re-verifying inner characters.',
      'Instead of allocating an O(n²) DP table, expand directly outward from each possible center.',
      'For each index `i`, call a helper `expand(i, i)` for odd palindromes and `expand(i, i + 1)` for even palindromes, summing the counts.',
    ],
    exampleWalkthrough:
      'For `"aaa"`: `i=0` gives `"a"`, `"aa"`; `i=1` gives `"a"`, `"aaa"`, `"aa"`; `i=2` gives `"a"`. Total = 6.',
    referenceSolution: `def count_substrings(s: str) -> int:
    n = len(s)
    total = 0

    def expand(left: int, right: int) -> int:
        count = 0
        while left >= 0 and right < n and s[left] == s[right]:
            count += 1
            left -= 1
            right += 1
        return count

    for i in range(n):
        total += expand(i, i)
        total += expand(i, i + 1)
    return total
`,
    explanation:
      'Every string of length `n` has `2n - 1` potential palindrome centers. Expanding outward stops immediately on the first mismatch, achieving O(n²) worst-case time and only O(1) auxiliary space.',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    visibleTests: [
      {
        id: 'n3-v1',
        label: 'All distinct chars',
        args: ['abc'],
        expected: 3,
        displayInput: '"abc"',
        displayExpected: '3',
      },
      {
        id: 'n3-v2',
        label: 'Repeated chars',
        args: ['aaa'],
        expected: 6,
        displayInput: '"aaa"',
        displayExpected: '6',
      },
      {
        id: 'n3-v3',
        label: 'Boundary: empty string',
        args: [''],
        expected: 0,
        isBoundary: true,
        displayInput: '""',
        displayExpected: '0',
      },
    ],
    hiddenTests: [
      {
        id: 'n3-h1',
        label: 'Single character',
        args: ['z'],
        expected: 1,
        isBoundary: true,
        displayInput: '"z"',
        displayExpected: '1',
      },
      {
        id: 'n3-h2',
        label: 'Even-length palindrome',
        args: ['abba'],
        expected: 6,
        displayInput: '"abba"',
        displayExpected: '6',
      },
      {
        id: 'n3-h3',
        label: 'Racecar',
        args: ['racecar'],
        expected: 10,
        displayInput: '"racecar"',
        displayExpected: '10',
      },
      {
        id: 'n3-h4',
        label: 'Four identical chars',
        args: ['aaaa'],
        expected: 10,
        displayInput: '"aaaa"',
        displayExpected: '10',
      },
      {
        id: 'n3-h5',
        label: 'Mixed odd and even centers',
        args: ['aabaa'],
        expected: 9,
        displayInput: '"aabaa"',
        displayExpected: '9',
      },
    ],
    followUpQuestions: [
      {
        id: 'n3-f1',
        question: 'Why might you prefer expand-around-center over a 2D DP table?',
        sampleGuidance: 'Expand-around-center uses O(1) memory instead of O(n²) memory, has better cache locality, and exits early on mismatches.',
        keywords: ['o(1)', 'space', 'cache', 'early'],
      },
      {
        id: 'n3-f2',
        question: 'What is the time complexity if all characters in `s` are equal?',
        sampleGuidance: 'Worst case is O(n²), yielding n*(n+1)/2 total palindromic substrings.',
        keywords: ['n^2', 'n²', 'quadratic'],
      },
      {
        id: 'n3-f3',
        question: 'Do you know an algorithm that solves this in linear O(n) time?',
        sampleGuidance: 'Manacher’s algorithm leverages symmetry across the rightmost palindrome boundary to achieve O(n) time and space.',
        keywords: ['manacher', 'symmetry'],
      },
    ],
  },
  {
    id: 'nvidia-power-of-two',
    companyId: 'nvidia',
    title: 'Memory Alignment: Power of Two Check',
    difficulty: 'Easy',
    topics: ['Arrays'],
    estimatedMinutes: 10,
    sourceCategory: 'Role-related exercise',
    sourceMetadata: {
      company: 'NVIDIA',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/power-of-two/',
      sourceLabel: 'LeetCode #231 — Power of Two',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Role-related',
      recommendationReason:
        'Memory page alignment and GPU buffer sizing frequently rely on O(1) bit checks for powers of two.',
      leetcodeUrl: 'https://leetcode.com/problems/power-of-two/',
      leetcodeLabel: 'LC 231',
    },
    description:
      'GPU memory allocators often validate that requested tile/buffer sizes are exact powers of two. Given an integer `n`, return `True` if `n` is a power of two (`n == 2^k` for some non-negative integer `k`), and `False` otherwise.\n\nSolve this in **O(1) time and O(1) space** using a bitwise trick rather than loops or floating-point logarithms.',
    simpleExplanation:
      'In binary, every power of two has exactly one `1` bit (like `8 = 1000`). Subtracting `1` flips that bit to `0` and everything after it to `1` (`7 = 0111`). Doing `n & (n - 1)` leaves `0` only when there was a single `1` bit!',
    examples: [
      { input: 'n = 16', output: 'True', explanation: '16 = 2^4.' },
      { input: 'n = 0', output: 'False', explanation: 'Powers of two must be strictly positive.' },
    ],
    constraints: ['-2^31 <= n <= 2^31 - 1'],
    functionName: 'is_power_of_two',
    starterCode: `def is_power_of_two(n: int) -> bool:
    """Return True if integer n is strictly a power of two using O(1) bitwise ops."""
    # Your code here
    pass
`,
    hints: [
      'Remember that zero and negative numbers are never powers of two.',
      'Write down the binary representations of 1, 2, 4, 8, and 16.',
      'Check `n > 0 and (n & (n - 1)) == 0`.',
    ],
    exampleWalkthrough:
      '`n = 8 (1000₂)`, `n - 1 = 7 (0111₂)`, `8 & 7 = 0` -> `True`. `n = 6 (0110₂)`, `n - 1 = 5 (0101₂)`, `6 & 5 = 4 != 0` -> `False`.',
    referenceSolution: `def is_power_of_two(n: int) -> bool:
    return n > 0 and (n & (n - 1)) == 0
`,
    explanation:
      'Clearing the lowest set bit with `n & (n - 1)` yields zero if and only if `n` had at most one set bit. Guarding `n > 0` excludes zero and negative integers.',
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(1)',
    visibleTests: [
      { id: 'n4-v1', label: '16 is 2^4', args: [16], expected: true, displayInput: '16', displayExpected: 'True' },
      { id: 'n4-v2', label: '3 is not a power of two', args: [3], expected: false, displayInput: '3', displayExpected: 'False' },
      { id: 'n4-v3', label: 'Boundary: 0', args: [0], expected: false, isBoundary: true, displayInput: '0', displayExpected: 'False' },
    ],
    hiddenTests: [
      { id: 'n4-h1', label: 'Boundary: 1 (2^0)', args: [1], expected: true, isBoundary: true, displayInput: '1', displayExpected: 'True' },
      { id: 'n4-h2', label: 'Negative power magnitude (-8)', args: [-8], expected: false, isBoundary: true, displayInput: '-8', displayExpected: 'False' },
      { id: 'n4-h3', label: 'Large power 2^30', args: [1073741824], expected: true, displayInput: '1073741824', displayExpected: 'True' },
      { id: 'n4-h4', label: 'Large non-power 2^30 - 1', args: [1073741823], expected: false, displayInput: '1073741823', displayExpected: 'False' },
      { id: 'n4-h5', label: 'Negative minimum -2^31', args: [-2147483648], expected: false, isBoundary: true, displayInput: '-2147483648', displayExpected: 'False' },
    ],
    followUpQuestions: [
      {
        id: 'n4-f1',
        question: 'In C/C++, why is checking `n > 0` critical before evaluating `n - 1`?',
        sampleGuidance: 'For signed 32-bit `INT_MIN` (`-2147483648`), subtracting 1 causes signed integer overflow (undefined behavior in C/C++).',
        keywords: ['overflow', 'int_min', 'undefined'],
      },
      {
        id: 'n4-f2',
        question: 'Why avoid `math.log2(n).is_integer()`?',
        sampleGuidance: 'Floating-point precision errors can misclassify large integers near powers of two, and log2 is slower than a single bitwise instruction.',
        keywords: ['float', 'precision', 'rounding'],
      },
      {
        id: 'n4-f3',
        question: 'How would you round a positive buffer size `x` UP to the next power of two?',
        sampleGuidance: 'In Python, `1 << (x - 1).bit_length()` for `x > 0` computes the ceiling power of two cleanly.',
        keywords: ['bit_length', 'shift', 'ceil'],
      },
    ],
  },
  {
    id: 'nvidia-subarray-sum-k',
    companyId: 'nvidia',
    title: 'Subarray Sum Equals K',
    difficulty: 'Medium',
    topics: ['Arrays', 'Hash Maps'],
    estimatedMinutes: 22,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'NVIDIA',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/subarray-sum-equals-k/',
      sourceLabel: 'LeetCode #560 — Subarray Sum Equals K',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason:
        'Prefix-sum + hash map counting technique essential for telemetry/windowed analytics and O(n) optimization.',
      leetcodeUrl: 'https://leetcode.com/problems/subarray-sum-equals-k/',
      leetcodeLabel: 'LC 560',
    },
    description:
      'Given an integer list `nums` (which may contain negative numbers and zeros) and an integer `k`, return the total number of **contiguous non-empty subarrays** whose elements sum to `k`.',
    simpleExplanation:
      'Keep a running total as you walk left to right. At every step, ask: "Have I seen a previous running total equal to `current_total - k`?" Every time I have, the slice between then and now sums to `k`!',
    examples: [
      { input: 'nums = [1, 1, 1], k = 2', output: '2' },
      { input: 'nums = [1, 2, 3], k = 3', output: '2', explanation: '[1, 2] and [3].' },
    ],
    constraints: ['0 <= len(nums) <= 2 * 10^4', '-1000 <= nums[i] <= 1000'],
    functionName: 'subarray_sum',
    starterCode: `def subarray_sum(nums: list[int], k: int) -> int:
    """Count contiguous subarrays summing to k in O(n) time."""
    # Your code here
    pass
`,
    hints: [
      'A sliding window fails here because negative numbers mean growing the window does not always increase its sum.',
      'Use a running prefix sum combined with a hash map `seen = {0: 1}` counting occurrences of each prefix sum.',
      'For each `x` in `nums`: `prefix += x`, add `seen.get(prefix - k, 0)` to `count`, then increment `seen[prefix]`.',
    ],
    exampleWalkthrough:
      'For `nums = [1, 2, 3], k = 3`: start `seen={0:1}, prefix=0`. `x=1 -> p=1 (1-3=-2 not in seen)`. `x=2 -> p=3 (3-3=0 in seen: +1)`. `x=3 -> p=6 (6-3=3 in seen: +1)`. Total = 2.',
    referenceSolution: `def subarray_sum(nums: list[int], k: int) -> int:
    seen: dict[int, int] = {0: 1}
    prefix = 0
    total = 0
    for x in nums:
        prefix += x
        total += seen.get(prefix - k, 0)
        seen[prefix] = seen.get(prefix, 0) + 1
    return total
`,
    explanation:
      'Any subarray `(i..j]` has sum `prefix[j] - prefix[i]`. Storing frequencies of earlier prefix sums counts all matching starting indices `i` in O(1) time per element.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    visibleTests: [
      { id: 'n5-v1', label: 'Overlapping subarrays', args: [[1, 1, 1], 2], expected: 2, displayInput: '[1, 1, 1], k=2', displayExpected: '2' },
      { id: 'n5-v2', label: 'Single and pair match', args: [[1, 2, 3], 3], expected: 2, displayInput: '[1, 2, 3], k=3', displayExpected: '2' },
      { id: 'n5-v3', label: 'Boundary: empty list', args: [[], 0], expected: 0, isBoundary: true, displayInput: '[], k=0', displayExpected: '0' },
    ],
    hiddenTests: [
      { id: 'n5-h1', label: 'Negative numbers cancel out', args: [[1, -1, 0], 0], expected: 3, displayInput: '[1, -1, 0], k=0', displayExpected: '3' },
      { id: 'n5-h2', label: 'All zeros', args: [[0, 0, 0], 0], expected: 6, isBoundary: true, displayInput: '[0, 0, 0], k=0', displayExpected: '6' },
      { id: 'n5-h3', label: 'Negative target k', args: [[-1, -1, 1], -1], expected: 3, displayInput: '[-1, -1, 1], k=-1', displayExpected: '3' },
      { id: 'n5-h4', label: 'No matching subarray', args: [[2, 4, 6], 5], expected: 0, displayInput: '[2, 4, 6], k=5', displayExpected: '0' },
      { id: 'n5-h5', label: 'Single matching element', args: [[7], 7], expected: 1, isBoundary: true, displayInput: '[7], k=7', displayExpected: '1' },
    ],
    followUpQuestions: [
      {
        id: 'n5-f1',
        question: 'Why must we initialize `seen = {0: 1}`?',
        sampleGuidance: 'It accounts for subarrays starting right at index 0, where `prefix == k` so `prefix - k == 0`.',
        keywords: ['index 0', 'start', 'prefix == k'],
      },
      {
        id: 'n5-f2',
        question: 'Why doesn’t a two-pointer sliding window work on this problem?',
        sampleGuidance: 'Because `nums` may contain negative values, expanding or shrinking the window does not monotonically increase or decrease the sum.',
        keywords: ['negative', 'monotonic'],
      },
      {
        id: 'n5-f3',
        question: 'What is the subtle bug if you update `seen[prefix]` before checking `seen.get(prefix - k, 0)`?',
        sampleGuidance: 'When `k == 0`, updating first would count the empty subarray ending at the current index against itself.',
        keywords: ['k == 0', 'empty', 'itself'],
      },
    ],
  },
];
