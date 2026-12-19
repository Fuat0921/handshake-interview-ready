import type { CodingChallenge } from '../../types';

export const NETFLIX_CHALLENGES: CodingChallenge[] = [
  {
    id: 'netflix-min-time-trips',
    companyId: 'netflix',
    title: 'Minimum Time to Complete Trips',
    difficulty: 'Medium',
    topics: ['Sorting', 'Arrays'],
    estimatedMinutes: 20,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'Netflix',
      position: 'Backend Engineering Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://leetcode.com/problems/minimum-time-to-complete-trips/',
      sourceLabel: 'LeetCode #2187 — Minimum Time to Complete Trips',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'Binary search on the answer space maps directly to throughput/worker-capacity scaling questions reported in Netflix OAs.',
      leetcodeUrl: 'https://leetcode.com/problems/minimum-time-to-complete-trips/',
      leetcodeLabel: 'LC 2187',
    },
    description:
      'You have independent backend workers where `times[i]` is the minutes worker `i` takes to finish one job. All workers run in parallel.\n\nReturn the **minimum total minutes** required for all workers combined to complete at least `total_trips` jobs.',
    simpleExplanation:
      'If 10 minutes finishes enough jobs, then 11 minutes definitely does too! That lets us binary search over the answer `mid` time, checking `sum(mid // t for t in times) >= total_trips`.',
    examples: [{ input: 'times = [1, 2, 3], total_trips = 5', output: '3', explanation: 'At t=3: 3//1 + 3//2 + 3//3 = 3 + 1 + 1 = 5.' }],
    constraints: ['1 <= len(times) <= 10^5', '1 <= times[i], total_trips <= 10^7'],
    functionName: 'minimum_time',
    starterCode: `def minimum_time(times: list[int], total_trips: int) -> int:
    """Return the minimum time required to complete at least total_trips jobs."""
    # Your code here
    pass
`,
    hints: [
      'Completed jobs is a monotonically non-decreasing function of time `T`.',
      'Binary search `lo = 1`, `hi = min(times) * total_trips`.',
      'At `mid = (lo + hi) // 2`, check if `sum(mid // t for t in times) >= total_trips`. If yes, `hi = mid`; else `lo = mid + 1`.',
    ],
    exampleWalkthrough: 'Bounds `[1, 5]`. `mid=3`: `3+1+1=5 >= 5` -> `hi=3`. `mid=2`: `2+1+0=3 < 5` -> `lo=3`. Return 3.',
    referenceSolution: `def minimum_time(times: list[int], total_trips: int) -> int:
    if total_trips <= 0 or not times:
        return 0
    lo = 1
    hi = min(times) * total_trips
    while lo < hi:
        mid = (lo + hi) // 2
        done = sum(mid // t for t in times)
        if done >= total_trips:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
    explanation: 'Searching monotonically over the time domain reduces an otherwise slow simulation to O(n log(min(times) * total_trips)).',
    timeComplexity: 'O(n log(min_t * total_trips))',
    spaceComplexity: 'O(1)',
    visibleTests: [
      { id: 'nf1-v1', label: 'Three workers', args: [[1, 2, 3], 5], expected: 3, displayInput: '[1,2,3], total=5', displayExpected: '3' },
      { id: 'nf1-v2', label: 'Single worker', args: [[2], 1], expected: 2, isBoundary: true, displayInput: '[2], total=1', displayExpected: '2' },
      { id: 'nf1-v3', label: 'Fastest worker handles all', args: [[1, 100, 1000], 5], expected: 5, displayInput: '[1,100,1000], total=5', displayExpected: '5' },
    ],
    hiddenTests: [
      { id: 'nf1-h1', label: 'Identical workers', args: [[5, 5, 5], 6], expected: 10, displayInput: '[5,5,5], total=6', displayExpected: '10' },
      { id: 'nf1-h2', label: 'Zero trips boundary', args: [[2, 3], 0], expected: 0, isBoundary: true, displayInput: '[2,3], total=0', displayExpected: '0' },
      { id: 'nf1-h3', label: 'Large trip count', args: [[10, 20, 30], 1000], expected: 5460, displayInput: '[10,20,30], total=1000', displayExpected: '5460' },
      { id: 'nf1-h4', label: 'Uneven speeds', args: [[2, 3, 5, 7], 10], expected: 10, displayInput: '[2,3,5,7], total=10', displayExpected: '10' },
      { id: 'nf1-h5', label: 'Single job many workers', args: [[100, 50, 25], 1], expected: 25, isBoundary: true, displayInput: '[100,50,25], total=1', displayExpected: '25' },
    ],
    followUpQuestions: [
      { id: 'nf1-f1', question: 'Why is `hi = min(times) * total_trips` a tight safe upper bound?', sampleGuidance: 'Even if only the single fastest worker ran alone, it would finish all trips in `min(times) * total_trips` minutes.', keywords: ['fastest', 'alone', 'upper bound'] },
      { id: 'nf1-f2', question: 'What is the time complexity?', sampleGuidance: 'O(n log M) where `M = min(times) * total_trips`.', keywords: ['log'] },
      { id: 'nf1-f3', question: 'How could you short-circuit the inner `sum(...)` loop for speed?', sampleGuidance: 'Accumulate in a loop and break as soon as `done >= total_trips`.', keywords: ['break', 'early'] },
    ],
  },
  {
    id: 'netflix-subarrays-k-distinct',
    companyId: 'netflix',
    title: 'Subarrays with K Different Integers',
    difficulty: 'Hard',
    topics: ['Arrays', 'Hash Maps'],
    estimatedMinutes: 30,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'Netflix',
      position: 'Backend Engineering Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://leetcode.com/problems/subarrays-with-k-different-integers/',
      sourceLabel: 'LeetCode #992 — Subarrays with K Different Integers',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Directly reported',
      recommendationReason: 'Exact-K sliding window decomposition reported in Netflix OA / CodeSignal backend challenges.',
      leetcodeUrl: 'https://leetcode.com/problems/subarrays-with-k-different-integers/',
      leetcodeLabel: 'LC 992',
    },
    description: 'Given an integer array `nums` and an integer `k`, return the number of contiguous subarrays that contain **exactly `k` distinct integers**.',
    simpleExplanation:
      'Counting "exactly K" directly with a sliding window is tricky, so use a clever subtraction: `exactly(K) = at_most(K) - at_most(K - 1)`! Counting "at most K" is a super clean sliding window.',
    examples: [{ input: 'nums = [1, 2, 1, 2, 3], k = 2', output: '7' }],
    constraints: ['0 <= len(nums) <= 2 * 10^4', '0 <= k <= len(nums)'],
    functionName: 'subarrays_with_k_distinct',
    starterCode: `def subarrays_with_k_distinct(nums: list[int], k: int) -> int:
    """Count contiguous subarrays containing exactly k distinct integers."""
    # Your code here
    pass
`,
    hints: [
      'Transform the problem using `at_most(k) - at_most(k - 1)`.',
      'Inside `at_most(limit)`, use a frequency dictionary and sliding window `[left, right]`.',
      'Shrink `left` whenever `len(freq) > limit`, deleting zero-count keys, then add `right - left + 1` to the total.',
    ],
    exampleWalkthrough: 'For `[1,2,1,2,3], k=2`: `at_most(2) = 12`, `at_most(1) = 5` -> `12 - 5 = 7`.',
    referenceSolution: `def subarrays_with_k_distinct(nums: list[int], k: int) -> int:
    if k <= 0 or not nums:
        return 0

    def at_most(limit: int) -> int:
        freq: dict[int, int] = {}
        left = 0
        total = 0
        for right, x in enumerate(nums):
            freq[x] = freq.get(x, 0) + 1
            while len(freq) > limit:
                lv = nums[left]
                freq[lv] -= 1
                if freq[lv] == 0:
                    del freq[lv]
                left += 1
            total += right - left + 1
        return total

    return at_most(k) - at_most(k - 1)
`,
    explanation: 'Every subarray ending at `right` with start in `[left..right]` has at most `limit` distinct values, so summing `right - left + 1` runs in O(n) total.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(k)',
    visibleTests: [
      { id: 'nf2-v1', label: 'Classic k=2', args: [[1, 2, 1, 2, 3], 2], expected: 7, displayInput: '[1,2,1,2,3], k=2', displayExpected: '7' },
      { id: 'nf2-v2', label: 'k=3', args: [[1, 2, 1, 3, 4], 3], expected: 3, displayInput: '[1,2,1,3,4], k=3', displayExpected: '3' },
      { id: 'nf2-v3', label: 'Boundary: k=0', args: [[1, 2, 3], 0], expected: 0, isBoundary: true, displayInput: '[1,2,3], k=0', displayExpected: '0' },
    ],
    hiddenTests: [
      { id: 'nf2-h1', label: 'All identical k=1', args: [[5, 5, 5, 5], 1], expected: 10, displayInput: '[5,5,5,5], k=1', displayExpected: '10' },
      { id: 'nf2-h2', label: 'k exceeds unique count', args: [[1, 2, 1], 3], expected: 0, isBoundary: true, displayInput: '[1,2,1], k=3', displayExpected: '0' },
      { id: 'nf2-h3', label: 'Empty input', args: [[], 1], expected: 0, isBoundary: true, displayInput: '[], k=1', displayExpected: '0' },
      { id: 'nf2-h4', label: 'Single element k=1', args: [[9], 1], expected: 1, isBoundary: true, displayInput: '[9], k=1', displayExpected: '1' },
      { id: 'nf2-h5', label: 'All distinct k=2', args: [[1, 2, 3, 4, 5], 2], expected: 4, displayInput: '[1,2,3,4,5], k=2', displayExpected: '4' },
    ],
    followUpQuestions: [
      { id: 'nf2-f1', question: 'Why does `at_most(k) - at_most(k - 1)` equal `exactly(k)`?', sampleGuidance: 'Because the set of subarrays with `<= k - 1` distinct values is a strict subset of those with `<= k`; subtracting leaves precisely `== k`.', keywords: ['subset', 'subtract', 'complement'] },
      { id: 'nf2-f2', question: 'Why must we `del freq[lv]` when the count hits 0?', sampleGuidance: 'Because `len(freq)` tracks the number of distinct elements inside the window.', keywords: ['len(freq)', 'distinct'] },
      { id: 'nf2-f3', question: 'What is the time and space complexity?', sampleGuidance: 'O(n) time (two linear passes) and O(k) hash map space.', keywords: ['o(n)', 'o(k)'] },
    ],
  },
  {
    id: 'netflix-koko-bananas',
    companyId: 'netflix',
    title: 'Minimum Streaming Bitrate',
    difficulty: 'Medium',
    topics: ['Sorting', 'Arrays'],
    estimatedMinutes: 18,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'Netflix',
      position: 'Backend Engineering Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/koko-eating-bananas/',
      sourceLabel: 'LeetCode #875 — Koko Eating Bananas',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'Classic capacity-sizing binary search analogous to adaptive streaming bitrate budgets.',
      leetcodeUrl: 'https://leetcode.com/problems/koko-eating-bananas/',
      leetcodeLabel: 'LC 875',
    },
    description: 'You have video chunk queues `piles` and `h` time slots. Each slot you process up to `k` units from a single pile. Return the **minimum integer rate `k`** so all piles finish within `h` time slots.',
    simpleExplanation: 'Binary search the slowest rate `k` between `1` and `max(piles)`. For any candidate rate `k`, total slots needed is the sum of `ceil(pile / k)`.',
    examples: [{ input: 'piles = [3, 6, 7, 11], h = 8', output: '4' }],
    constraints: ['1 <= len(piles) <= h <= 10^9'],
    functionName: 'min_processing_rate',
    starterCode: `def min_processing_rate(piles: list[int], h: int) -> int:
    """Return minimum integer rate k to finish all piles within h slots."""
    # Your code here
    pass
`,
    hints: [
      'Higher rates never take more time slots (monotonicity).',
      'Compute integer ceiling division as `(pile + k - 1) // k` to avoid float errors.',
      'Binary search `lo = 1, hi = max(piles)`.',
    ],
    exampleWalkthrough: 'At `k=4`: `ceil(3/4)+ceil(6/4)+ceil(7/4)+ceil(11/4) = 1+2+2+3 = 8 <= 8`. At `k=3`: `1+2+3+4 = 10 > 8`. Answer is 4.',
    referenceSolution: `def min_processing_rate(piles: list[int], h: int) -> int:
    if not piles:
        return 0
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        slots = sum((p + mid - 1) // mid for p in piles)
        if slots <= h:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
    explanation: 'Integer ceiling division `(p + mid - 1) // mid` avoids floating-point inaccuracy on large pile sizes.',
    timeComplexity: 'O(n log(max(piles)))',
    spaceComplexity: 'O(1)',
    visibleTests: [
      { id: 'nf3-v1', label: 'Standard 4 piles', args: [[3, 6, 7, 11], 8], expected: 4, displayInput: '[3,6,7,11], h=8', displayExpected: '4' },
      { id: 'nf3-v2', label: 'Exact 1 slot per pile', args: [[30, 11, 23, 4, 20], 5], expected: 30, isBoundary: true, displayInput: 'h == len(piles)', displayExpected: '30' },
      { id: 'nf3-v3', label: 'Boundary: empty piles', args: [[], 5], expected: 0, isBoundary: true, displayInput: '[], h=5', displayExpected: '0' },
    ],
    hiddenTests: [
      { id: 'nf3-h1', label: 'h = 6', args: [[30, 11, 23, 4, 20], 6], expected: 23, displayInput: 'h=6', displayExpected: '23' },
      { id: 'nf3-h2', label: 'Huge time budget returns 1', args: [[5, 5, 5], 1000], expected: 1, isBoundary: true, displayInput: 'huge h', displayExpected: '1' },
      { id: 'nf3-h3', label: 'Single pile', args: [[10], 3], expected: 4, displayInput: '[10], h=3', displayExpected: '4' },
      { id: 'nf3-h4', label: 'All ones', args: [[1, 1, 1, 1], 4], expected: 1, displayInput: '[1,1,1,1], h=4', displayExpected: '1' },
      { id: 'nf3-h5', label: 'Exact divisor', args: [[8, 16, 24], 6], expected: 8, displayInput: '[8,16,24], h=6', displayExpected: '8' },
    ],
    followUpQuestions: [
      { id: 'nf3-f1', question: 'Why prefer `(p + mid - 1) // mid` over `math.ceil(p / mid)`?', sampleGuidance: 'Exact integer arithmetic avoids floating-point rounding bugs for huge integers.', keywords: ['integer', 'float', 'precision'] },
      { id: 'nf3-f2', question: 'What is the time complexity?', sampleGuidance: 'O(n log M) where M is `max(piles)`.', keywords: ['log'] },
      { id: 'nf3-f3', question: 'What happens if `h < len(piles)`?', sampleGuidance: 'Impossible because each pile needs at least 1 slot; you would return -1 or raise ValueError.', keywords: ['impossible', '-1', 'validate'] },
    ],
  },
  {
    id: 'netflix-rate-limiter',
    companyId: 'netflix',
    title: 'Sliding Window Rate Limiter',
    difficulty: 'Medium',
    topics: ['Hash Maps', 'Arrays'],
    estimatedMinutes: 20,
    sourceCategory: 'Role-related exercise',
    sourceMetadata: {
      company: 'Netflix',
      position: 'Backend Engineering Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://leetcode.com/problems/logger-rate-limiter/',
      sourceLabel: 'LeetCode #359 — Logger Rate Limiter Analog',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Role-related',
      recommendationReason: 'Practical backend API throttling exercise reflecting production service reliability.',
      leetcodeUrl: 'https://leetcode.com/problems/logger-rate-limiter/',
      leetcodeLabel: 'LC 359',
    },
    description:
      'Implement a per-user sliding-window rate limiter allowing at most `max_requests` within any inclusive window of duration `window_size` seconds (`[t - window_size + 1, t]`).\n\nGiven `requests` as `[user_id, timestamp]` sorted by non-decreasing timestamp, return a list of booleans indicating whether each request is allowed.',
    simpleExplanation: 'Give each user their own queue of accepted timestamps. When a request arrives at time `t`, drop timestamps older than `t - window_size + 1`. If fewer than `max_requests` remain, accept and append `t`!',
    examples: [{ input: 'max_requests = 2, window_size = 5, requests = [["u1",1],["u1",2],["u1",3],["u1",6]]', output: '[True, True, False, True]' }],
    constraints: ['Timestamps arrive in non-decreasing order.', 'max_requests >= 1, window_size >= 1.'],
    functionName: 'rate_limit',
    starterCode: `from collections import deque

def rate_limit(max_requests: int, window_size: int, requests: list[list]) -> list[bool]:
    """Return True/False per request using a per-user sliding window limiter."""
    # Your code here
    pass
`,
    hints: [
      'Rejected requests should NOT be appended to the user’s accepted timestamp queue.',
      'Keep `dict[str, deque[int]]` mapping each user to their recent accepted timestamps.',
      'Before checking capacity, evict while `q and q[0] <= ts - window_size`.',
    ],
    exampleWalkthrough: 'Window 5, max 2: `[u1,1]` ok `[1]`, `[u1,2]` ok `[1,2]`, `[u1,3]` denied (len 2), `[u1,6]` evicts `1` (<= 6-5=1) -> ok `[2,6]`.',
    referenceSolution: `from collections import deque

def rate_limit(max_requests: int, window_size: int, requests: list[list]) -> list[bool]:
    windows: dict[str, deque[int]] = {}
    out: list[bool] = []
    for user, ts in requests:
        q = windows.get(user)
        if q is None:
            q = deque()
            windows[user] = q
        cutoff = ts - window_size
        while q and q[0] <= cutoff:
            q.popleft()
        if len(q) < max_requests:
            q.append(ts)
            out.append(True)
        else:
            out.append(False)
    return out
`,
    explanation: 'Each accepted timestamp is pushed and popped from its user’s deque at most once, giving O(1) amortized time per request.',
    timeComplexity: 'O(n) total',
    spaceComplexity: 'O(active requests)',
    visibleTests: [
      { id: 'nf4-v1', label: 'Single user throttle & reset', args: [2, 5, [['u1', 1], ['u1', 2], ['u1', 3], ['u1', 6]]], expected: [true, true, false, true], displayInput: 'max=2, win=5, 4 reqs', displayExpected: '[True,True,False,True]' },
      { id: 'nf4-v2', label: 'Independent users', args: [1, 10, [['a', 1], ['b', 1], ['a', 5], ['b', 11]]], expected: [true, true, false, true], displayInput: 'users a & b', displayExpected: '[True,True,False,True]' },
      { id: 'nf4-v3', label: 'Boundary: empty requests', args: [2, 5, []], expected: [], isBoundary: true, displayInput: '[]', displayExpected: '[]' },
    ],
    hiddenTests: [
      { id: 'nf4-h1', label: 'Exact boundary timestamp allowed', args: [1, 5, [['u', 0], ['u', 4], ['u', 5]]], expected: [true, false, true], isBoundary: true, displayInput: 't=0,4,5 with win=5', displayExpected: '[True,False,True]' },
      { id: 'nf4-h2', label: 'Same timestamp burst', args: [2, 10, [['u', 5], ['u', 5], ['u', 5]]], expected: [true, true, false], displayInput: 'burst at t=5', displayExpected: '[True,True,False]' },
      { id: 'nf4-h3', label: 'Window size 1 allows per second', args: [1, 1, [['u', 1], ['u', 1], ['u', 2]]], expected: [true, false, true], isBoundary: true, displayInput: 'win=1', displayExpected: '[True,False,True]' },
      { id: 'nf4-h4', label: 'Denied request does not consume future slot', args: [1, 3, [['u', 1], ['u', 2], ['u', 4]]], expected: [true, false, true], displayInput: 'denied not stored', displayExpected: '[True,False,True]' },
      { id: 'nf4-h5', label: 'Large time jump clears history', args: [2, 5, [['u', 1], ['u', 2], ['u', 100], ['u', 101]]], expected: [true, true, true, true], displayInput: 'jump to t=100', displayExpected: '[True,True,True,True]' },
    ],
    followUpQuestions: [
      { id: 'nf4-f1', question: 'How would you prevent inactive user keys from leaking memory indefinitely?', sampleGuidance: 'Periodically sweep expired users or store them in an LRU/TTL eviction structure.', keywords: ['ttl', 'evict', 'sweep', 'memory leak'] },
      { id: 'nf4-f2', question: 'How do you enforce this across multiple backend servers?', sampleGuidance: 'Move state into a shared low-latency store like Redis using sorted sets or sliding-window Lua scripts.', keywords: ['redis', 'distributed', 'atomic', 'lua'] },
      { id: 'nf4-f3', question: 'What is the trade-off versus a token bucket?', sampleGuidance: 'Token bucket uses O(1) memory per user (just count + last_refill), while sliding window log enforces exact per-window caps at O(max_requests) memory.', keywords: ['token bucket', 'o(1)', 'burst'] },
    ],
  },
  {
    id: 'netflix-range-sum-parity',
    companyId: 'netflix',
    title: 'Prefix Range Sum Queries',
    difficulty: 'Easy',
    topics: ['Arrays'],
    estimatedMinutes: 10,
    sourceCategory: 'Role-related exercise',
    sourceMetadata: {
      company: 'Netflix',
      position: 'Backend Engineering Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/range-sum-query-immutable/',
      sourceLabel: 'LeetCode #303 — Range Sum Query - Immutable',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Role-related',
      recommendationReason: 'Precomputed prefix sums for O(1) range queries are foundational to metrics aggregation.',
      leetcodeUrl: 'https://leetcode.com/problems/range-sum-query-immutable/',
      leetcodeLabel: 'LC 303',
    },
    description: 'Given an integer array `nums` and a list of inclusive queries `[left, right]`, answer every query with the sum of `nums[left..right]` in **O(1) time per query** after preprocessing.',
    simpleExplanation: 'Build a running total array where `prefix[i]` stores the sum of the first `i` items. Then any range sum `[l, r]` is just one subtraction: `prefix[r + 1] - prefix[l]`!',
    examples: [{ input: 'nums = [-2, 0, 3, -5, 2, -1], queries = [[0, 2], [2, 5], [0, 5]]', output: '[1, -1, -3]' }],
    constraints: ['0 <= left <= right < len(nums)'],
    functionName: 'range_sums',
    starterCode: `def range_sums(nums: list[int], queries: list[list[int]]) -> list[int]:
    """Answer each inclusive [left, right] sum query in O(1) after O(n) preprocessing."""
    # Your code here
    pass
`,
    hints: [
      'Avoid re-summing slices `sum(nums[l:r+1])` per query (O(n*q)).',
      'Build `prefix = [0]` of length `n + 1`.',
      'Each query `[l, r]` returns `prefix[r + 1] - prefix[l]`.',
    ],
    exampleWalkthrough: 'For `[-2, 0, 3]`, `prefix = [0, -2, -2, 1]`. Query `[0,2]` = `1 - 0 = 1`.',
    referenceSolution: `def range_sums(nums: list[int], queries: list[list[int]]) -> list[int]:
    prefix = [0]
    for x in nums:
        prefix.append(prefix[-1] + x)
    return [prefix[r + 1] - prefix[l] for l, r in queries]
`,
    explanation: 'Using a leading zero sentinel in `prefix` eliminates special-case branches for queries starting at index 0.',
    timeComplexity: 'O(n + q)',
    spaceComplexity: 'O(n)',
    visibleTests: [
      { id: 'nf5-v1', label: 'Three queries', args: [[-2, 0, 3, -5, 2, -1], [[0, 2], [2, 5], [0, 5]]], expected: [1, -1, -3], displayInput: '[-2,0,3,-5,2,-1], 3 queries', displayExpected: '[1, -1, -3]' },
      { id: 'nf5-v2', label: 'Single element query', args: [[10, 20, 30], [[1, 1]]], expected: [20], isBoundary: true, displayInput: 'query [1,1]', displayExpected: '[20]' },
      { id: 'nf5-v3', label: 'Boundary: no queries', args: [[1, 2, 3], []], expected: [], isBoundary: true, displayInput: 'no queries', displayExpected: '[]' },
    ],
    hiddenTests: [
      { id: 'nf5-h1', label: 'Empty array and queries', args: [[], []], expected: [], isBoundary: true, displayInput: '[], []', displayExpected: '[]' },
      { id: 'nf5-h2', label: 'All negatives', args: [[-5, -3, -2], [[0, 2], [1, 2]]], expected: [-10, -5], displayInput: 'all negatives', displayExpected: '[-10, -5]' },
      { id: 'nf5-h3', label: 'Zeros', args: [[0, 0, 0], [[0, 2], [0, 0]]], expected: [0, 0], displayInput: 'zeros', displayExpected: '[0, 0]' },
      { id: 'nf5-h4', label: 'Repeated queries', args: [[4, 6, 8], [[0, 1], [0, 1], [1, 2]]], expected: [10, 10, 14], displayInput: 'repeated', displayExpected: '[10, 10, 14]' },
      { id: 'nf5-h5', label: 'Single item array', args: [[42], [[0, 0]]], expected: [42], isBoundary: true, displayInput: '[42], [[0,0]]', displayExpected: '[42]' },
    ],
    followUpQuestions: [
      { id: 'nf5-f1', question: 'What if values in `nums` could also be updated between queries?', sampleGuidance: 'Use a Fenwick Tree (Binary Indexed Tree) or Segment Tree for O(log n) updates and O(log n) range sums.', keywords: ['fenwick', 'segment', 'bit', 'log n'] },
      { id: 'nf5-f2', question: 'Why is the leading `0` in `prefix` useful?', sampleGuidance: 'It lets `[0, r]` use the exact same formula `prefix[r+1] - prefix[0]` with no `if l == 0:` branch.', keywords: ['sentinel', 'branch', 'l == 0'] },
      { id: 'nf5-f3', question: 'What is the total complexity for `n` items and `q` queries?', sampleGuidance: 'O(n + q) time and O(n) space.', keywords: ['n + q'] },
    ],
  },
];
