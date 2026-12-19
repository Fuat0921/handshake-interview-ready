import type { CodingChallenge } from '../../types';

export const HANDSHAKE_CHALLENGES: CodingChallenge[] = [
  {
    id: 'hs-vending-machine',
    companyId: 'handshake',
    title: 'Stateful Vending Machine Simulator',
    difficulty: 'Medium',
    topics: ['Hash Maps', 'Arrays'],
    estimatedMinutes: 25,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'Handshake',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://www.interviewquery.com/interview-guides/handshake-software-engineer',
      sourceLabel: 'Public Interview Guide — Handshake SWE practical OOP reports',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'Handshake emphasizes practical, cleanly tested stateful/OOP logic rather than abstract puzzle tricks.',
    },
    description:
      'Build a clean stateful `VendingMachine` initialized with `inventory` (`{item: [price_cents, count]}`). Simulate `ops` in order and return a list of status strings:\n- `["insert", cents]` -> add positive `cents` to balance, return `f"balance:{balance}"`.\n- `["buy", item]` -> if item missing or out of stock, return `"out_of_stock"`; if balance < price, return `"insufficient_funds"`; otherwise decrement count, subtract price, return `f"dispensed:{item}:change:{change}"` and reset balance to `0`.\n- `["refund"]` -> reset balance to `0` and return `f"refunded:{amount}"`.\n\nInvalid negative inserts return `"invalid_amount"` without changing balance.',
    simpleExplanation:
      'Keep a dictionary for items and an integer for the student’s inserted balance. Handle each command cleanly with clear guard checks so state never goes negative or inconsistent.',
    examples: [{ input: 'inventory = {"tea": [150, 1]}, ops = [["insert",200],["buy","tea"],["buy","tea"]]', output: '["balance:200", "dispensed:tea:change:50", "out_of_stock"]' }],
    constraints: ['All prices and coins are integers in cents.'],
    functionName: 'simulate_vending',
    starterCode: `class VendingMachine:
    def __init__(self, inventory: dict[str, list[int]]):
        # Copy inventory safely so caller input is not mutated
        self.inventory = {k: [v[0], v[1]] for k, v in inventory.items()}
        self.balance = 0

    def execute(self, op: list) -> str:
        # Handle "insert", "buy", and "refund"
        return ""

def simulate_vending(inventory: dict[str, list[int]], ops: list[list]) -> list[str]:
    vm = VendingMachine(inventory)
    return [vm.execute(op) for op in ops]
`,
    hints: [
      'Use clean guard clauses (`if ...: return ...`) for each invalid or failure case before mutating state.',
      'Copy the input inventory dictionary so tests can inspect safely.',
      'On successful purchase, remember to reset `self.balance = 0` after computing `change = self.balance - price`.',
    ],
    exampleWalkthrough: 'Insert 200 -> `"balance:200"`. Buy tea (price 150, qty 1) -> qty 0, balance 0, `"dispensed:tea:change:50"`. Second buy -> `"out_of_stock"`.',
    referenceSolution: `class VendingMachine:
    def __init__(self, inventory: dict[str, list[int]]):
        self.inventory = {k: [v[0], v[1]] for k, v in inventory.items()}
        self.balance = 0

    def execute(self, op: list) -> str:
        cmd = op[0]
        if cmd == "insert":
            cents = op[1]
            if cents <= 0:
                return "invalid_amount"
            self.balance += cents
            return f"balance:{self.balance}"
        if cmd == "buy":
            item = op[1]
            entry = self.inventory.get(item)
            if not entry or entry[1] <= 0:
                return "out_of_stock"
            price = entry[0]
            if self.balance < price:
                return "insufficient_funds"
            entry[1] -= 1
            change = self.balance - price
            self.balance = 0
            return f"dispensed:{item}:change:{change}"
        if cmd == "refund":
            amt = self.balance
            self.balance = 0
            return f"refunded:{amt}"
        return "unknown_command"

def simulate_vending(inventory: dict[str, list[int]], ops: list[list]) -> list[str]:
    vm = VendingMachine(inventory)
    return [vm.execute(op) for op in ops]
`,
    explanation: 'Clear preconditions keep state transitions atomic and idempotent—failed buys leave balance and stock completely untouched.',
    timeComplexity: 'O(1) per op',
    spaceComplexity: 'O(items)',
    visibleTests: [
      { id: 'hs1-v1', label: 'Insert, buy, then out of stock', args: [{ tea: [150, 1] }, [['insert', 200], ['buy', 'tea'], ['buy', 'tea']]], expected: ['balance:200', 'dispensed:tea:change:50', 'out_of_stock'], displayInput: 'tea(150,1), insert 200, buy x2', displayExpected: '["balance:200","dispensed:tea:change:50","out_of_stock"]' },
      { id: 'hs1-v2', label: 'Insufficient funds then refund', args: [{ soda: [125, 2] }, [['insert', 100], ['buy', 'soda'], ['refund']]], expected: ['balance:100', 'insufficient_funds', 'refunded:100'], displayInput: 'insert 100, buy soda(125), refund', displayExpected: '["balance:100","insufficient_funds","refunded:100"]' },
      { id: 'hs1-v3', label: 'Boundary: invalid insert', args: [{}, [['insert', -50], ['refund']]], expected: ['invalid_amount', 'refunded:0'], isBoundary: true, displayInput: 'insert -50, refund', displayExpected: '["invalid_amount","refunded:0"]' },
    ],
    hiddenTests: [
      { id: 'hs1-h1', label: 'Empty ops list', args: [{ gum: [50, 5] }, []], expected: [], isBoundary: true, displayInput: '[]', displayExpected: '[]' },
      { id: 'hs1-h2', label: 'Exact change purchase', args: [{ bar: [100, 1] }, [['insert', 25], ['insert', 75], ['buy', 'bar']]], expected: ['balance:25', 'balance:100', 'dispensed:bar:change:0'], displayInput: 'exact change', displayExpected: 'change:0' },
      { id: 'hs1-h3', label: 'Unknown item returns out_of_stock', args: [{ water: [100, 2] }, [['buy', 'coffee']]], expected: ['out_of_stock'], displayInput: 'buy missing item', displayExpected: '["out_of_stock"]' },
      { id: 'hs1-h4', label: 'Zero insert rejected', args: [{ water: [100, 1] }, [['insert', 0]]], expected: ['invalid_amount'], isBoundary: true, displayInput: 'insert 0', displayExpected: '["invalid_amount"]' },
      { id: 'hs1-h5', label: 'Repeated refund is idempotent', args: [{}, [['insert', 50], ['refund'], ['refund']]], expected: ['balance:50', 'refunded:50', 'refunded:0'], isBoundary: true, displayInput: 'double refund', displayExpected: '["balance:50","refunded:50","refunded:0"]' },
    ],
    followUpQuestions: [
      { id: 'hs1-f1', question: 'How would you extend change dispensing to return specific coin denominations (quarters, dimes, nickels)?', sampleGuidance: 'Track coin counts in a drawer and use a greedy (or DP for non-canonical coins) routine, checking availability before completing the sale.', keywords: ['coin', 'greedy', 'dp', 'drawer'] },
      { id: 'hs1-f2', question: 'What makes the `buy` command safe if a student clicks quickly twice?', sampleGuidance: 'Guard conditions + decrementing inventory before emitting change ensure a single item cannot be dispensed twice (idempotency / transactional update).', keywords: ['idempotent', 'atomic', 'lock', 'stock'] },
      { id: 'hs1-f3', question: 'Which unit test cases would you write first?', sampleGuidance: 'Exact change, insufficient funds leaving balance intact, out-of-stock, negative/zero coin inserts, and repeated refund.', keywords: ['edge', 'insufficient', 'refund'] },
    ],
  },
  {
    id: 'hs-skill-match',
    companyId: 'handshake',
    title: 'Rank Matching Internships by Skill Overlap',
    difficulty: 'Easy',
    topics: ['Hash Maps', 'Sorting'],
    estimatedMinutes: 15,
    sourceCategory: 'Role-related exercise',
    sourceMetadata: {
      company: 'Handshake',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://joinhandshake.com/careers/',
      sourceLabel: 'Handshake Engineering — Role-related Product Exercise',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Role-related',
      recommendationReason: 'Reflects Handshake’s core product domain: ranking relevant jobs for students deterministically.',
    },
    description:
      'Given a list of `student_skills` and a list of `jobs` (each formatted `[job_id, required_skills]`), return the `job_id`s ordered by **highest overlap count** (case-insensitive) descending, breaking ties **alphabetically by `job_id` ascending**.',
    simpleExplanation: 'Convert the student’s skills into a lowercase set for fast checks. Count how many unique required skills match each job, then sort by `(-match_count, job_id)`.',
    examples: [{ input: 'student_skills = ["Python","SQL"], jobs = [["j2",["python"]],["j1",["SQL","python","Go"]]]', output: '["j1", "j2"]' }],
    constraints: ['Duplicate skills within a single job or student list count once.'],
    functionName: 'rank_jobs',
    starterCode: `def rank_jobs(student_skills: list[str], jobs: list[list]) -> list[str]:
    """Rank job IDs by descending case-insensitive skill overlap, tie-broken alphabetically."""
    # Your code here
    pass
`,
    hints: [
      'Normalize all skills with `.lower()` and deduplicate with Python `set`.',
      'Compute overlap with `len(student_set & job_set)`.',
      'Sort by key `(-overlap, job_id)` and return the list of `job_id`s.',
    ],
    exampleWalkthrough: '`j1` overlaps 2 (`sql`, `python`); `j2` overlaps 1 (`python`) -> `["j1", "j2"]`.',
    referenceSolution: `def rank_jobs(student_skills: list[str], jobs: list[list]) -> list[str]:
    student_set = {s.strip().lower() for s in student_skills}
    scored = []
    for job_id, reqs in jobs:
        req_set = {r.strip().lower() for r in reqs}
        overlap = len(student_set & req_set)
        scored.append((-overlap, job_id))
    scored.sort()
    return [job_id for _, job_id in scored]
`,
    explanation: 'Set intersection handles deduplication and O(1) lookup, while tuple sorting `(-overlap, job_id)` keeps tie-breaking deterministic.',
    timeComplexity: 'O(S + J*R + J log J)',
    spaceComplexity: 'O(S + J)',
    visibleTests: [
      { id: 'hs2-v1', label: 'Case-insensitive ranking', args: [['Python', 'SQL'], [['j2', ['python']], ['j1', ['SQL', 'python', 'Go']]]], expected: ['j1', 'j2'], displayInput: '2 jobs', displayExpected: '["j1", "j2"]' },
      { id: 'hs2-v2', label: 'Alphabetical tie-break', args: [['Git'], [['z-role', ['git']], ['a-role', ['git']]]], expected: ['a-role', 'z-role'], displayInput: 'tie on 1 skill', displayExpected: '["a-role", "z-role"]' },
      { id: 'hs2-v3', label: 'Boundary: empty jobs', args: [['Python'], []], expected: [], isBoundary: true, displayInput: 'empty jobs', displayExpected: '[]' },
    ],
    hiddenTests: [
      { id: 'hs2-h1', label: 'Empty student skills preserves alphabetical order', args: [[], [['b', ['go']], ['a', ['py']]]], expected: ['a', 'b'], isBoundary: true, displayInput: 'no student skills', displayExpected: '["a", "b"]' },
      { id: 'hs2-h2', label: 'Duplicate skills only counted once', args: [['Python', 'python'], [['j1', ['Python', 'PYTHON']], ['j2', ['Python', 'SQL']]]], expected: ['j1', 'j2'], displayInput: 'duplicates ignored', displayExpected: '["j1", "j2"]' },
      { id: 'hs2-h3', label: 'Whitespace trimmed', args: [['  React '], [['j1', ['react']], ['j2', ['vue']]]], expected: ['j1', 'j2'], displayInput: 'whitespace', displayExpected: '["j1", "j2"]' },
      { id: 'hs2-h4', label: 'Job with zero required skills', args: [['Python'], [['j0', []], ['j1', ['Python']]]], expected: ['j1', 'j0'], isBoundary: true, displayInput: 'empty reqs', displayExpected: '["j1", "j0"]' },
      { id: 'hs2-h5', label: 'Three-tier score ordering', args: [['a', 'b', 'c'], [['low', ['a']], ['high', ['a', 'b', 'c']], ['mid', ['b', 'c']]]], expected: ['high', 'mid', 'low'], displayInput: '3 tiers', displayExpected: '["high", "mid", "low"]' },
    ],
    followUpQuestions: [
      { id: 'hs2-f1', question: 'How would you avoid rebuilding `student_set` or support thousands of students efficiently?', sampleGuidance: 'Build an inverted index mapping each normalized skill to the list of job IDs requiring it.', keywords: ['inverted index', 'map'] },
      { id: 'hs2-f2', question: 'Would overlap % (`overlap / len(required)`) rank jobs differently from raw count?', sampleGuidance: 'Yes: a job requiring 1 matching skill scores 100%, whereas a job requiring 10 with 3 matches scores 30%. Clarifying ranking goals with product is key.', keywords: ['percent', 'normalize', 'denominator'] },
      { id: 'hs2-f3', question: 'What is the time complexity?', sampleGuidance: 'O(S + total_req_skills + J log J).', keywords: ['log j'] },
    ],
  },
  {
    id: 'hs-group-anagrams',
    companyId: 'handshake',
    title: 'Group Anagrams',
    difficulty: 'Medium',
    topics: ['Hash Maps', 'Strings'],
    estimatedMinutes: 16,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'Handshake',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/group-anagrams/',
      sourceLabel: 'LeetCode #49 — Group Anagrams',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'Readable data grouping exercise testing canonical dictionary keys.',
      leetcodeUrl: 'https://leetcode.com/problems/group-anagrams/',
      leetcodeLabel: 'LC 49',
    },
    description: 'Given a list of lowercase words `strs`, group words that are **anagrams** of each other and return the groups in any order.',
    simpleExplanation: 'Two words are anagrams if sorting their letters gives the exact same string (e.g., `"eat"` and `"tea"` both become `"aet"`). Group words by that sorted key in a dictionary!',
    examples: [{ input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]' }],
    constraints: ['0 <= len(strs) <= 10^4'],
    functionName: 'group_anagrams',
    starterCode: `from collections import defaultdict

def group_anagrams(strs: list[str]) -> list[list[str]]:
    """Group strings that are anagrams of each other."""
    # Your code here
    pass
`,
    hints: [
      'Every anagram shares an identical canonical signature.',
      'Use `defaultdict(list)` keyed by `"".join(sorted(word))` (or a 26-count tuple).',
      'Return `list(groups.values())`.',
    ],
    exampleWalkthrough: '`"eat" -> "aet"`, `"tea" -> "aet"`, `"tan" -> "ant"` -> grouped together cleanly.',
    referenceSolution: `from collections import defaultdict

def group_anagrams(strs: list[str]) -> list[list[str]]:
    groups: dict[str, list[str]] = defaultdict(list)
    for word in strs:
        key = "".join(sorted(word))
        groups[key].append(word)
    return list(groups.values())
`,
    explanation: 'Canonicalizing each word turns anagram comparison into O(1) dictionary insertion.',
    timeComplexity: 'O(N * K log K)',
    spaceComplexity: 'O(N * K)',
    comparisonMode: 'unordered_string_lists',
    visibleTests: [
      { id: 'hs3-v1', label: 'Classic 6 words', args: [['eat', 'tea', 'tan', 'ate', 'nat', 'bat']], expected: [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']], displayInput: '["eat","tea","tan","ate","nat","bat"]', displayExpected: '3 anagram groups' },
      { id: 'hs3-v2', label: 'Boundary: empty string', args: [['']], expected: [['']], isBoundary: true, displayInput: '[""]', displayExpected: '[[""]]' },
      { id: 'hs3-v3', label: 'Boundary: empty list', args: [[]], expected: [], isBoundary: true, displayInput: '[]', displayExpected: '[]' },
    ],
    hiddenTests: [
      { id: 'hs3-h1', label: 'All identical words', args: [['aa', 'aa', 'aa']], expected: [['aa', 'aa', 'aa']], displayInput: 'duplicates', displayExpected: '[["aa","aa","aa"]]' },
      { id: 'hs3-h2', label: 'No anagrams', args: [['cat', 'dog', 'bird']], expected: [['cat'], ['dog'], ['bird']], displayInput: 'distinct', displayExpected: '3 singletons' },
      { id: 'hs3-h3', label: 'Single letter words', args: [['a', 'b', 'a']], expected: [['a', 'a'], ['b']], displayInput: '["a","b","a"]', displayExpected: '[["a","a"],["b"]]' },
      { id: 'hs3-h4', label: 'Empty strings mixed with words', args: [['', 'ab', '', 'ba']], expected: [['', ''], ['ab', 'ba']], isBoundary: true, displayInput: 'mixed empty', displayExpected: '[["",""],["ab","ba"]]' },
      { id: 'hs3-h5', label: 'Longer words', args: [['listen', 'silent', 'enlist', 'google']], expected: [['listen', 'silent', 'enlist'], ['google']], displayInput: 'listen/silent', displayExpected: '2 groups' },
    ],
    followUpQuestions: [
      { id: 'hs3-f1', question: 'How can you optimize the key generation from O(K log K) to O(K)?', sampleGuidance: 'Use a 26-element character frequency tuple `(count_a, ..., count_z)` for lowercase English letters.', keywords: ['26', 'tuple', 'frequency', 'count'] },
      { id: 'hs3-f2', question: 'Would the 26-letter tuple work for Unicode inputs?', sampleGuidance: 'No, you would revert to sorting or use a sorted `(char, count)` tuple.', keywords: ['unicode', 'sort'] },
      { id: 'hs3-f3', question: 'What is the space complexity?', sampleGuidance: 'O(N * K) to store all words and keys.', keywords: ['n * k', 'nk'] },
    ],
  },
  {
    id: 'hs-population-doubling',
    companyId: 'handshake',
    title: 'Growth Simulation Threshold',
    difficulty: 'Easy',
    topics: ['Arrays'],
    estimatedMinutes: 10,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'Handshake',
      position: 'Software Engineering Intern',
      interviewYear: '2024',
      region: 'United States',
      sourceUrl: 'https://www.interviewquery.com/interview-guides/handshake-software-engineer',
      sourceLabel: 'Public Interview Guide — Handshake Growth Logic Exercise',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'Mirrors practical simulation / loop-termination puzzles reported in Handshake early screens.',
    },
    description:
      'A lab culture starts with `initial` cells. At the end of each hour, the population **doubles**, except every `decay_every` hours (e.g. hours 3, 6, 9, ...) a cleanup removes `decay_amount` cells (clamped at 0) **after** doubling.\n\nReturn the **first hour** at which the population reaches at least `target`, or `-1` if it hits 0 or fails to grow past `max_hours`.',
    simpleExplanation: 'Run a clear hour-by-hour simulation up to `max_hours`, checking the target right after each hour’s update and returning `-1` cleanly if the population dies out.',
    examples: [{ input: 'initial=10, decay_every=3, decay_amount=15, target=50, max_hours=10', output: '3' }],
    constraints: ['initial >= 0, target >= 0, max_hours >= 0'],
    functionName: 'hours_to_target',
    starterCode: `def hours_to_target(
    initial: int,
    decay_every: int,
    decay_amount: int,
    target: int,
    max_hours: int,
) -> int:
    """Return earliest hour population >= target, or -1 if unreached."""
    # Your code here
    pass
`,
    hints: [
      'Handle the base case first: if `initial >= target`, return `0`.',
      'Loop `hour` from `1` to `max_hours`: double population, apply decay when `decay_every > 0 and hour % decay_every == 0`.',
      'Clamp at 0 and return `-1` immediately if population reaches `0` (while `target > 0`).',
    ],
    exampleWalkthrough: 'Hour 0: 10. Hour 1: 20. Hour 2: 40. Hour 3: 80 - 15 = 65 >= 50 -> return `3`.',
    referenceSolution: `def hours_to_target(
    initial: int,
    decay_every: int,
    decay_amount: int,
    target: int,
    max_hours: int,
) -> int:
    if initial >= target:
        return 0
    pop = initial
    for hour in range(1, max_hours + 1):
        pop *= 2
        if decay_every > 0 and hour % decay_every == 0:
            pop = max(0, pop - decay_amount)
        if pop >= target:
            return hour
        if pop == 0:
            return -1
    return -1
`,
    explanation: 'Explicit guard checks for `initial >= target`, `decay_every == 0`, and population extinction keep the simulation safe and deterministic.',
    timeComplexity: 'O(max_hours)',
    spaceComplexity: 'O(1)',
    visibleTests: [
      { id: 'hs4-v1', label: 'Reaches target on decay hour', args: [10, 3, 15, 50, 10], expected: 3, displayInput: 'init=10, decay@3(-15), target=50', displayExpected: '3' },
      { id: 'hs4-v2', label: 'Boundary: already at target', args: [100, 2, 10, 50, 10], expected: 0, isBoundary: true, displayInput: 'init=100, target=50', displayExpected: '0' },
      { id: 'hs4-v3', label: 'Boundary: dies out', args: [5, 1, 20, 100, 10], expected: -1, isBoundary: true, displayInput: 'dies at hour 1', displayExpected: '-1' },
    ],
    hiddenTests: [
      { id: 'hs4-h1', label: 'No decay (decay_every=0)', args: [1, 0, 100, 16, 10], expected: 4, isBoundary: true, displayInput: 'no decay', displayExpected: '4' },
      { id: 'hs4-h2', label: 'Exceeds max_hours', args: [1, 0, 0, 1000, 5], expected: -1, displayInput: 'max_hours=5', displayExpected: '-1' },
      { id: 'hs4-h3', label: 'Exact match on final allowed hour', args: [2, 0, 0, 8, 2], expected: 2, isBoundary: true, displayInput: 'exact hour 2', displayExpected: '2' },
      { id: 'hs4-h4', label: 'Zero target', args: [0, 1, 1, 0, 5], expected: 0, isBoundary: true, displayInput: 'init=0, target=0', displayExpected: '0' },
      { id: 'hs4-h5', label: 'Zero initial with positive target', args: [0, 2, 1, 10, 10], expected: -1, isBoundary: true, displayInput: 'init=0, target=10', displayExpected: '-1' },
    ],
    followUpQuestions: [
      { id: 'hs4-f1', question: 'Why guard `decay_every > 0` before computing `hour % decay_every`?', sampleGuidance: 'Modulo by zero raises `ZeroDivisionError` in Python.', keywords: ['zerodivision', 'modulo', 'zero'] },
      { id: 'hs4-f2', question: 'Why return `-1` immediately when `pop == 0`?', sampleGuidance: 'Zero doubled stays zero forever, so continuing the remaining hours can never reach a positive target.', keywords: ['zero', 'never', 'early'] },
      { id: 'hs4-f3', question: 'How would you handle huge `max_hours` without risking big-int slowdown?', sampleGuidance: 'Cap work once `pop` stops growing or detect steady-state cycles; here `pop >= target` terminates in O(log target) steps if it grows.', keywords: ['log', 'cycle', 'cap'] },
    ],
  },
  {
    id: 'hs-feed-pagination',
    companyId: 'handshake',
    title: 'Paginated Job Feed Slicer',
    difficulty: 'Easy',
    topics: ['Arrays'],
    estimatedMinutes: 10,
    sourceCategory: 'Role-related exercise',
    sourceMetadata: {
      company: 'Handshake',
      position: 'Software Engineering Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://joinhandshake.com/careers/',
      sourceLabel: 'Handshake Engineering — Role-related API Exercise',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Role-related',
      recommendationReason: 'Clean API boundary handling for paginated job search feeds.',
    },
    description:
      'Given a list of job IDs `items`, a 1-indexed `page` number, and `page_size`, return a dictionary with:\n- `"items"`: the sliced items for that page (`[]` if out of range).\n- `"total"`: total item count.\n- `"total_pages"`: ceiling pages (`0` if empty).\n- `"has_next"`: boolean.\n- `"has_prev"`: boolean.\n\nIf `page < 1` or `page_size < 1`, clamp `page` to `1` and treat `page_size` as `1`.',
    simpleExplanation: 'Compute `total_pages` with integer ceiling division, slice `[start:end]` safely, and fill in clean boolean flags for Next/Prev buttons.',
    examples: [{ input: 'items=["a","b","c","d","e"], page=2, page_size=2', output: '{"items":["c","d"],"total":5,"total_pages":3,"has_next":True,"has_prev":True}' }],
    constraints: ['page and page_size may be <= 0 in edge tests.'],
    functionName: 'paginate_feed',
    starterCode: `def paginate_feed(items: list[str], page: int, page_size: int) -> dict:
    """Return a clean pagination metadata dictionary for a job feed."""
    # Your code here
    pass
`,
    hints: [
      'Clamp `page = max(1, page)` and `page_size = max(1, page_size)`.',
      '`total_pages = (total + page_size - 1) // page_size` when `total > 0` else `0`.',
      '`start = (page - 1) * page_size`, `has_prev = page > 1 and total_pages > 0`, `has_next = page < total_pages`.',
    ],
    exampleWalkthrough: '5 items, page 2, size 2 -> `start=2, end=4` -> `["c","d"]`, `total_pages=3`, `has_next=True`, `has_prev=True`.',
    referenceSolution: `def paginate_feed(items: list[str], page: int, page_size: int) -> dict:
    page = max(1, page)
    page_size = max(1, page_size)
    total = len(items)
    total_pages = (total + page_size - 1) // page_size if total > 0 else 0
    start = (page - 1) * page_size
    end = start + page_size
    page_items = items[start:end] if start < total else []
    return {
        "items": page_items,
        "total": total,
        "total_pages": total_pages,
        "has_next": page < total_pages,
        "has_prev": page > 1 and total_pages > 0,
    }
`,
    explanation: 'Consistent metadata clamping protects frontend pagination controls from empty, negative, or out-of-range page requests.',
    timeComplexity: 'O(page_size)',
    spaceComplexity: 'O(page_size)',
    visibleTests: [
      { id: 'hs5-v1', label: 'Middle page', args: [['a', 'b', 'c', 'd', 'e'], 2, 2], expected: { items: ['c', 'd'], total: 5, total_pages: 3, has_next: true, has_prev: true }, displayInput: '5 items, page=2, size=2', displayExpected: 'items=["c","d"], total_pages=3' },
      { id: 'hs5-v2', label: 'Last partial page', args: [['a', 'b', 'c', 'd', 'e'], 3, 2], expected: { items: ['e'], total: 5, total_pages: 3, has_next: false, has_prev: true }, displayInput: '5 items, page=3, size=2', displayExpected: 'items=["e"], has_next=False' },
      { id: 'hs5-v3', label: 'Boundary: empty feed', args: [[], 1, 10], expected: { items: [], total: 0, total_pages: 0, has_next: false, has_prev: false }, isBoundary: true, displayInput: '[], page=1, size=10', displayExpected: 'total=0, total_pages=0' },
    ],
    hiddenTests: [
      { id: 'hs5-h1', label: 'Out of range high page', args: [['a', 'b'], 5, 2], expected: { items: [], total: 2, total_pages: 1, has_next: false, has_prev: true }, isBoundary: true, displayInput: 'page=5 > total_pages=1', displayExpected: 'items=[], has_prev=True' },
      { id: 'hs5-h2', label: 'Negative page clamped to 1', args: [['x', 'y'], -3, 2], expected: { items: ['x', 'y'], total: 2, total_pages: 1, has_next: false, has_prev: false }, isBoundary: true, displayInput: 'page=-3', displayExpected: 'clamped to page 1' },
      { id: 'hs5-h3', label: 'Zero page_size clamped to 1', args: [['x', 'y'], 1, 0], expected: { items: ['x'], total: 2, total_pages: 2, has_next: true, has_prev: false }, isBoundary: true, displayInput: 'page_size=0', displayExpected: 'clamped to size 1' },
      { id: 'hs5-h4', label: 'Exact multiple', args: [['a', 'b', 'c', 'd'], 2, 2], expected: { items: ['c', 'd'], total: 4, total_pages: 2, has_next: false, has_prev: true }, displayInput: '4 items, page=2, size=2', displayExpected: 'has_next=False' },
      { id: 'hs5-h5', label: 'First page of many', args: [['a', 'b', 'c'], 1, 1], expected: { items: ['a'], total: 3, total_pages: 3, has_next: true, has_prev: false }, displayInput: 'page=1, size=1', displayExpected: 'has_next=True, has_prev=False' },
    ],
    followUpQuestions: [
      { id: 'hs5-f1', question: 'Why do large production feeds switch from offset pagination to cursor-based pagination?', sampleGuidance: 'SQL `OFFSET` gets slower at deep pages and suffers from duplicate/skipped items when new jobs are inserted while scrolling.', keywords: ['cursor', 'offset', 'duplicate', 'insert'] },
      { id: 'hs5-f2', question: 'What is the time complexity of slicing in Python?', sampleGuidance: 'O(page_size) because it copies only the slice elements.', keywords: ['page_size'] },
      { id: 'hs5-f3', question: 'How would you avoid returning `total_pages = 1` when `total == 0`?', sampleGuidance: 'Explicitly guard `if total > 0 else 0`.', keywords: ['total > 0', '0'] },
    ],
  },
];
