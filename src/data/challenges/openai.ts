import type { CodingChallenge } from '../../types';

export const OPENAI_CHALLENGES: CodingChallenge[] = [
  {
    id: 'openai-stable-softmax',
    companyId: 'openai',
    title: 'Numerically Stable Softmax',
    difficulty: 'Medium',
    topics: ['Arrays'],
    estimatedMinutes: 15,
    sourceCategory: 'Role-related exercise',
    sourceMetadata: {
      company: 'OpenAI',
      position: 'Machine Learning Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://pytorch.org/docs/stable/generated/torch.nn.functional.softmax.html',
      sourceLabel: 'PyTorch Official Docs — Softmax Primitive',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Role-related',
      recommendationReason: 'Core ML numerical primitive used to prevent floating-point overflow during probability normalization.',
    },
    description:
      'Implement a **numerically stable softmax** function over a list of floating-point `logits` using pure Python (`math.exp`). Return an empty list `[]` if `logits` is empty.\n\nEnsure very large logits (e.g., `[1000.0, 1001.0, 1002.0]`) do **not** raise `OverflowError`!',
    simpleExplanation:
      'Normally `exp(1000)` explodes past computer float limits. Subtracting the largest number in the list from every item first keeps all exponents <= 0 (so `exp` is always between 0 and 1) and gives the exact same probabilities!',
    examples: [{ input: 'logits = [1000.0, 1001.0, 1002.0]', output: '[0.09003, 0.24473, 0.66524]' }],
    constraints: ['0 <= len(logits) <= 10^4', '-10^6 <= logits[i] <= 10^6'],
    functionName: 'stable_softmax',
    starterCode: `import math

def stable_softmax(logits: list[float]) -> list[float]:
    """Compute numerically stable softmax probabilities for a 1D list of logits."""
    # Your code here
    pass
`,
    hints: [
      'Naive `math.exp(1000)` raises `OverflowError`.',
      'Softmax is shift-invariant: `softmax(x) == softmax(x - c)` for any constant `c`.',
      'Set `m = max(logits)`, compute `exps = [math.exp(x - m) for x in logits]`, and divide each by `sum(exps)`.',
    ],
    exampleWalkthrough:
      'Subtract `max=1002` -> `[-2, -1, 0]`. `exp` gives `[0.1353, 0.3679, 1.0]`, sum `1.5032` -> `[0.0900, 0.2447, 0.6652]`.',
    referenceSolution: `import math

def stable_softmax(logits: list[float]) -> list[float]:
    if not logits:
        return []
    m = max(logits)
    exps = [math.exp(x - m) for x in logits]
    total = sum(exps)
    return [v / total for v in exps]
`,
    explanation: 'Shifting by `-max(logits)` keeps the largest exponent equal to `0` (`exp(0) == 1.0`), guaranteeing the denominator is at least `1.0` and preventing overflow/underflow.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    comparisonMode: 'float_tol',
    visibleTests: [
      { id: 'oa1-v1', label: 'Large logits (no overflow)', args: [[1000.0, 1001.0, 1002.0]], expected: [0.09003057, 0.24472847, 0.66524096], displayInput: '[1000.0, 1001.0, 1002.0]', displayExpected: '[0.0900, 0.2447, 0.6652]' },
      { id: 'oa1-v2', label: 'Equal logits uniform distribution', args: [[2.0, 2.0, 2.0, 2.0]], expected: [0.25, 0.25, 0.25, 0.25], displayInput: '[2.0, 2.0, 2.0, 2.0]', displayExpected: '[0.25, 0.25, 0.25, 0.25]' },
      { id: 'oa1-v3', label: 'Boundary: empty list', args: [[]], expected: [], isBoundary: true, displayInput: '[]', displayExpected: '[]' },
    ],
    hiddenTests: [
      { id: 'oa1-h1', label: 'Single element returns [1.0]', args: [[-999.0]], expected: [1.0], isBoundary: true, displayInput: '[-999.0]', displayExpected: '[1.0]' },
      { id: 'oa1-h2', label: 'Very negative logits (no divide by zero)', args: [[-1000.0, -1000.0]], expected: [0.5, 0.5], isBoundary: true, displayInput: '[-1000.0, -1000.0]', displayExpected: '[0.5, 0.5]' },
      { id: 'oa1-h3', label: 'Zeros', args: [[0.0, 0.0]], expected: [0.5, 0.5], displayInput: '[0.0, 0.0]', displayExpected: '[0.5, 0.5]' },
      { id: 'oa1-h4', label: 'One dominant logit', args: [[0.0, 100.0, 0.0]], expected: [0.0, 1.0, 0.0], displayInput: '[0.0, 100.0, 0.0]', displayExpected: '[0.0, 1.0, 0.0]' },
      { id: 'oa1-h5', label: 'Classic [1, 2, 3]', args: [[1.0, 2.0, 3.0]], expected: [0.09003057, 0.24472847, 0.66524096], displayInput: '[1.0, 2.0, 3.0]', displayExpected: '[0.0900, 0.2447, 0.6652]' },
    ],
    followUpQuestions: [
      { id: 'oa1-f1', question: 'Why does subtracting `max(logits)` also prevent underflow to `0 / 0` when all logits are `-1000`?', sampleGuidance: 'Because the maximum element becomes `0`, so `exp(0) == 1.0` guarantees the denominator is strictly `>= 1.0`.', keywords: ['denominator', 'exp(0)', 'underflow'] },
      { id: 'oa1-f2', question: 'How would you implement `log_softmax` stably for cross-entropy loss?', sampleGuidance: 'Compute `(x - m) - math.log(sum(exp(x_j - m)))` directly instead of taking `log(softmax(x))` to avoid `log(0)`.', keywords: ['logsumexp', 'log(0)', 'subtract'] },
      { id: 'oa1-f3', question: 'What is the time and space complexity?', sampleGuidance: 'O(n) time and O(n) output space.', keywords: ['o(n)'] },
    ],
  },
  {
    id: 'openai-time-kv-store',
    companyId: 'openai',
    title: 'Time-Based Key-Value Store',
    difficulty: 'Medium',
    topics: ['Hash Maps', 'Sorting'],
    estimatedMinutes: 25,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'OpenAI',
      position: 'Machine Learning Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://leetcode.com/problems/time-based-key-value-store/',
      sourceLabel: 'LeetCode #981 — Time Based Key-Value Store',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'Stateful versioned lookup store combining hash maps with binary search—matches OpenAI engineering interviews.',
      leetcodeUrl: 'https://leetcode.com/problems/time-based-key-value-store/',
      leetcodeLabel: 'LC 981',
    },
    description:
      'Build a time-versioned key-value store where timestamps for `set(key, value, timestamp)` arrive in strictly increasing order.\n- `get(key, timestamp)` returns the value with the **largest `prev_ts <= timestamp`**, or `""` if none exists.\n\nImplement `simulate_time_map(ops)` where each op is `["set", key, val, ts]` or `["get", key, ts]`, returning the list of all `get` results.',
    simpleExplanation:
      'Store a sorted list of `(timestamp, value)` entries under each key. On `get`, binary search for the rightmost entry whose timestamp is `<= target`.',
    examples: [{ input: 'ops = [["set","m","v1",1],["get","m",1],["get","m",3],["set","m","v2",4],["get","m",4]]', output: '["v1", "v1", "v2"]' }],
    constraints: ['Timestamps for set are strictly increasing.', 'Up to 10^4 operations.'],
    functionName: 'simulate_time_map',
    starterCode: `from bisect import bisect_right

class TimeMap:
    def __init__(self):
        self.store: dict[str, list[tuple[int, str]]] = {}

    def set(self, key: str, value: str, timestamp: int) -> None:
        # Your code here
        pass

    def get(self, key: str, timestamp: int) -> str:
        # Your code here
        return ""

def simulate_time_map(ops: list[list]) -> list[str]:
    tm = TimeMap()
    out = []
    for op in ops:
        if op[0] == "set":
            tm.set(op[1], op[2], op[3])
        elif op[0] == "get":
            out.append(tm.get(op[1], op[2]))
    return out
`,
    hints: [
      'Because `set` timestamps are strictly increasing, appending naturally keeps each key’s list sorted.',
      'Separate parallel lists `timestamps[key]` and `values[key]` make `bisect_right` effortless.',
      'Call `idx = bisect_right(ts_list, timestamp) - 1`; if `idx >= 0`, return `val_list[idx]`, else `""`.',
    ],
    exampleWalkthrough: '`ts=[1, 4], vals=["v1", "v2"]`. `get(3)` -> `bisect_right` returns 1 -> `idx = 0` -> `"v1"`.',
    referenceSolution: `from bisect import bisect_right

class TimeMap:
    def __init__(self):
        self.timestamps: dict[str, list[int]] = {}
        self.values: dict[str, list[str]] = {}

    def set(self, key: str, value: str, timestamp: int) -> None:
        if key not in self.timestamps:
            self.timestamps[key] = []
            self.values[key] = []
        self.timestamps[key].append(timestamp)
        self.values[key].append(value)

    def get(self, key: str, timestamp: int) -> str:
        ts_list = self.timestamps.get(key)
        if not ts_list:
            return ""
        idx = bisect_right(ts_list, timestamp) - 1
        if idx < 0:
            return ""
        return self.values[key][idx]

def simulate_time_map(ops: list[list]) -> list[str]:
    tm = TimeMap()
    out = []
    for op in ops:
        if op[0] == "set":
            tm.set(op[1], op[2], op[3])
        elif op[0] == "get":
            out.append(tm.get(op[1], op[2]))
    return out
`,
    explanation: 'Parallel sorted lists support O(1) amortized `set` and O(log k) `get` via binary search.',
    timeComplexity: 'O(1) set, O(log k) get',
    spaceComplexity: 'O(total sets)',
    visibleTests: [
      { id: 'oa2-v1', label: 'Exact and floor timestamps', args: [[['set', 'm', 'v1', 1], ['get', 'm', 1], ['get', 'm', 3], ['set', 'm', 'v2', 4], ['get', 'm', 4], ['get', 'm', 5]]], expected: ['v1', 'v1', 'v2', 'v2'], displayInput: 'set@1,4 get@1,3,4,5', displayExpected: '["v1","v1","v2","v2"]' },
      { id: 'oa2-v2', label: 'Boundary: query before first timestamp', args: [[['set', 'k', 'a', 10], ['get', 'k', 5]]], expected: [''], isBoundary: true, displayInput: 'set@10, get@5', displayExpected: '[""]' },
      { id: 'oa2-v3', label: 'Boundary: missing key', args: [[['get', 'missing', 10]]], expected: [''], isBoundary: true, displayInput: 'get missing', displayExpected: '[""]' },
    ],
    hiddenTests: [
      { id: 'oa2-h1', label: 'Multiple independent keys', args: [[['set', 'a', '1', 1], ['set', 'b', '2', 2], ['get', 'a', 5], ['get', 'b', 1]]], expected: ['1', ''], displayInput: '2 keys', displayExpected: '["1", ""]' },
      { id: 'oa2-h2', label: 'Only sets', args: [[['set', 'a', '1', 1]]], expected: [], isBoundary: true, displayInput: 'sets only', displayExpected: '[]' },
      { id: 'oa2-h3', label: 'Empty ops', args: [[]], expected: [], isBoundary: true, displayInput: '[]', displayExpected: '[]' },
      { id: 'oa2-h4', label: 'Binary search picks middle', args: [[['set', 'x', 't1', 1], ['set', 'x', 't5', 5], ['set', 'x', 't10', 10], ['set', 'x', 't20', 20], ['get', 'x', 7], ['get', 'x', 19]]], expected: ['t5', 't10'], displayInput: '4 versions', displayExpected: '["t5", "t10"]' },
      { id: 'oa2-h5', label: 'Overwrite with empty string value', args: [[['set', 'k', 'nonempty', 1], ['set', 'k', '', 2], ['get', 'k', 2], ['get', 'k', 1]]], expected: ['', 'nonempty'], displayInput: 'empty string value', displayExpected: '["", "nonempty"]' },
    ],
    followUpQuestions: [
      { id: 'oa2-f1', question: 'What if `set` timestamps could arrive out of order?', sampleGuidance: 'Use `bisect_right` to insert in sorted order (O(k) shift) or switch to a balanced BST / skip list for O(log k) writes.', keywords: ['bisect', 'bst', 'out of order'] },
      { id: 'oa2-f2', question: 'How would you persist and scale this if history grew too large for RAM?', sampleGuidance: 'Shard by key across nodes and flush older timestamp segments to immutable sorted files (LSM-tree style).', keywords: ['shard', 'disk', 'lsm'] },
      { id: 'oa2-f3', question: 'What is the time complexity of `get`?', sampleGuidance: 'O(log k) where k is the number of versions stored for that key.', keywords: ['log k', 'log n'] },
    ],
  },
  {
    id: 'openai-conv2d',
    companyId: 'openai',
    title: '2D Convolution (Valid Padding)',
    difficulty: 'Medium',
    topics: ['Arrays'],
    estimatedMinutes: 20,
    sourceCategory: 'Role-related exercise',
    sourceMetadata: {
      company: 'OpenAI',
      position: 'Machine Learning Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://leetcode.com/problems/largest-local-values-in-a-matrix/',
      sourceLabel: 'LeetCode #2373 — Matrix Window Analog',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Role-related',
      recommendationReason: 'Sliding 2D kernel operations mirror PyTorch/NumPy tensor fundamentals expected in ML engineering rounds.',
      leetcodeUrl: 'https://leetcode.com/problems/largest-local-values-in-a-matrix/',
      leetcodeLabel: 'LC 2373',
    },
    description: 'Given a 2D numeric `matrix` (`H x W`) and a smaller `kernel` (`KH x KW`), compute the **2D valid cross-correlation** (sliding kernel dot product, stride 1, no padding). Return `[]` if either input is empty or if the kernel is larger than the matrix.',
    simpleExplanation: 'Slide the small kernel window across every valid top-left corner of the big matrix, multiply matching cells, and add them up into the output grid.',
    examples: [{ input: 'matrix = [[1,2,3],[4,5,6],[7,8,9]], kernel = [[1,0],[0,1]]', output: '[[6, 8], [12, 14]]' }],
    constraints: ['Output dimensions are (H - KH + 1) x (W - KW + 1).'],
    functionName: 'conv2d_valid',
    starterCode: `def conv2d_valid(matrix: list[list[float]], kernel: list[list[float]]) -> list[list[float]]:
    """Compute valid 2D cross-correlation with stride 1 and no padding."""
    # Your code here
    pass
`,
    hints: [
      'Validate dimensions first: if `H < KH` or `W < KW` or empty, return `[]`.',
      'Output shape is `out_h = H - KH + 1` by `out_w = W - KW + 1`.',
      'Four clean loops compute `out[i][j] = sum(matrix[i+ki][j+kj] * kernel[ki][kj])`.',
    ],
    exampleWalkthrough: 'Top-left `(0,0)`: `1*1 + 2*0 + 4*0 + 5*1 = 6`. Top-right `(0,1)`: `2*1 + 6*1 = 8`.',
    referenceSolution: `def conv2d_valid(matrix: list[list[float]], kernel: list[list[float]]) -> list[list[float]]:
    if not matrix or not matrix[0] or not kernel or not kernel[0]:
        return []
    h, w = len(matrix), len(matrix[0])
    kh, kw = len(kernel), len(kernel[0])
    if kh > h or kw > w:
        return []
    out_h = h - kh + 1
    out_w = w - kw + 1
    out = [[0.0 for _ in range(out_w)] for _ in range(out_h)]
    for i in range(out_h):
        for j in range(out_w):
            acc = 0.0
            for ki in range(kh):
                for kj in range(kw):
                    acc += matrix[i + ki][j + kj] * kernel[ki][kj]
            out[i][j] = acc
    return out
`,
    explanation: 'Clean dimension validation followed by explicit sliding-window dot products avoids off-by-one shape errors.',
    timeComplexity: 'O((H-KH+1)*(W-KW+1)*KH*KW)',
    spaceComplexity: 'O(out_h * out_w)',
    comparisonMode: 'float_tol',
    visibleTests: [
      { id: 'oa3-v1', label: '3x3 with 2x2 diagonal kernel', args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [[1, 0], [0, 1]]], expected: [[6, 8], [12, 14]], displayInput: '3x3, 2x2', displayExpected: '[[6,8],[12,14]]' },
      { id: 'oa3-v2', label: 'Boundary: kernel larger than matrix', args: [[[1, 2]], [[1, 2, 3]]], expected: [], isBoundary: true, displayInput: '1x2, 1x3', displayExpected: '[]' },
      { id: 'oa3-v3', label: 'Boundary: empty input', args: [[], [[1]]], expected: [], isBoundary: true, displayInput: '[], [[1]]', displayExpected: '[]' },
    ],
    hiddenTests: [
      { id: 'oa3-h1', label: 'Kernel same size as matrix', args: [[[2, 3], [4, 5]], [[1, 1], [1, 1]]], expected: [[14]], isBoundary: true, displayInput: '2x2, 2x2', displayExpected: '[[14]]' },
      { id: 'oa3-h2', label: '1x1 scaling kernel', args: [[[1, -2], [3, -4]], [[2]]], expected: [[2, -4], [6, -8]], displayInput: 'scale by 2', displayExpected: '[[2,-4],[6,-8]]' },
      { id: 'oa3-h3', label: 'Edge detector zeros uniform image', args: [[[5, 5, 5], [5, 5, 5], [5, 5, 5]], [[1, -1], [1, -1]]], expected: [[0, 0], [0, 0]], displayInput: 'uniform image', displayExpected: '[[0,0],[0,0]]' },
      { id: 'oa3-h4', label: 'Rectangular 2x4 with 2x2', args: [[[1, 0, 2, 0], [0, 3, 0, 4]], [[1, 1], [1, 1]]], expected: [[4, 5, 6]], displayInput: '2x4, 2x2', displayExpected: '[[4,5,6]]' },
      { id: 'oa3-h5', label: 'Floating point weights', args: [[[2.0, 4.0], [6.0, 8.0]], [[0.25, 0.25], [0.25, 0.25]]], expected: [[5.0]], displayInput: 'average pool', displayExpected: '[[5.0]]' },
    ],
    followUpQuestions: [
      { id: 'oa3-f1', question: 'What is the difference between cross-correlation and true mathematical convolution?', sampleGuidance: 'True convolution flips the kernel both horizontally and vertically before computing the dot product.', keywords: ['flip', 'rotate', '180'] },
      { id: 'oa3-f2', question: 'How is output size computed if you add `padding` and `stride`?', sampleGuidance: '`floor((H + 2*padding - KH) / stride) + 1`.', keywords: ['stride', 'padding', 'floor'] },
      { id: 'oa3-f3', question: 'How do GPUs accelerate 2D convolution?', sampleGuidance: 'Using `im2col` lowering to matrix multiplication (GEMM), Winograd transforms, or FFT for large kernels.', keywords: ['im2col', 'gemm', 'fft'] },
    ],
  },
  {
    id: 'openai-moving-average',
    companyId: 'openai',
    title: 'Streaming Moving Average',
    difficulty: 'Easy',
    topics: ['Arrays'],
    estimatedMinutes: 12,
    sourceCategory: 'Role-related exercise',
    sourceMetadata: {
      company: 'OpenAI',
      position: 'Machine Learning Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/moving-average-from-data-stream/',
      sourceLabel: 'LeetCode #346 — Moving Average from Data Stream',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Role-related',
      recommendationReason: 'O(1) running-window loss smoothing helper directly used in training telemetry pipelines.',
      leetcodeUrl: 'https://leetcode.com/problems/moving-average-from-data-stream/',
      leetcodeLabel: 'LC 346',
    },
    description: 'Given a sliding window size `window_size` and a stream of floating-point `values`, return a list containing the moving average of the last `min(count, window_size)` values after each new number arrives.',
    simpleExplanation: 'Keep a bounded queue of the last `window_size` numbers and a running sum. Each new value adds to the sum; if the queue is full, pop the oldest number and subtract it from the sum!',
    examples: [{ input: 'window_size = 3, values = [1, 10, 3, 5]', output: '[1.0, 5.5, 4.6667, 6.0]' }],
    constraints: ['window_size >= 1'],
    functionName: 'moving_averages',
    starterCode: `from collections import deque

def moving_averages(window_size: int, values: list[float]) -> list[float]:
    """Return the rolling average after each streamed value in O(1) per item."""
    # Your code here
    pass
`,
    hints: [
      'Avoid calling `sum(window)` every step because that takes O(window_size) per value.',
      'Use `collections.deque` plus a running `total` variable.',
      'When `len(q) == window_size`, subtract `q.popleft()` from `total` before appending the new value.',
    ],
    exampleWalkthrough: '`[1]`->1.0, `[1,10]`->5.5, `[1,10,3]`->4.6667, pop 1 `[10,3,5]`->6.0.',
    referenceSolution: `from collections import deque

def moving_averages(window_size: int, values: list[float]) -> list[float]:
    if window_size <= 0 or not values:
        return []
    q: deque[float] = deque()
    running = 0.0
    out: list[float] = []
    for v in values:
        if len(q) == window_size:
            running -= q.popleft()
        q.append(v)
        running += v
        out.append(running / len(q))
    return out
`,
    explanation: 'Maintaining a running sum inside a bounded `deque` achieves O(1) amortized time per stream element.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(window_size)',
    comparisonMode: 'float_tol',
    visibleTests: [
      { id: 'oa4-v1', label: 'Window size 3', args: [3, [1, 10, 3, 5]], expected: [1.0, 5.5, 4.666667, 6.0], displayInput: 'k=3, [1,10,3,5]', displayExpected: '[1.0, 5.5, 4.6667, 6.0]' },
      { id: 'oa4-v2', label: 'Window size 1', args: [1, [4, -2, 8]], expected: [4.0, -2.0, 8.0], isBoundary: true, displayInput: 'k=1, [4,-2,8]', displayExpected: '[4.0, -2.0, 8.0]' },
      { id: 'oa4-v3', label: 'Boundary: empty stream', args: [3, []], expected: [], isBoundary: true, displayInput: 'k=3, []', displayExpected: '[]' },
    ],
    hiddenTests: [
      { id: 'oa4-h1', label: 'Window larger than stream', args: [10, [2, 4, 6]], expected: [2.0, 3.0, 4.0], isBoundary: true, displayInput: 'k=10, [2,4,6]', displayExpected: '[2.0,3.0,4.0]' },
      { id: 'oa4-h2', label: 'All zeros', args: [2, [0, 0, 0]], expected: [0.0, 0.0, 0.0], displayInput: 'zeros', displayExpected: '[0.0,0.0,0.0]' },
      { id: 'oa4-h3', label: 'Negative and positive cancel', args: [2, [5, -5, 5, -5]], expected: [5.0, 0.0, 0.0, 0.0], displayInput: 'alternating', displayExpected: '[5.0,0.0,0.0,0.0]' },
      { id: 'oa4-h4', label: 'Floats', args: [2, [1.5, 2.5, 3.5]], expected: [1.5, 2.0, 3.0], displayInput: 'floats', displayExpected: '[1.5,2.0,3.0]' },
      { id: 'oa4-h5', label: 'Single value', args: [5, [7]], expected: [7.0], isBoundary: true, displayInput: 'k=5, [7]', displayExpected: '[7.0]' },
    ],
    followUpQuestions: [
      { id: 'oa4-f1', question: 'What floating-point drift issue can happen with long streams?', sampleGuidance: 'Repeatedly adding and subtracting floats accumulates rounding error; periodic recomputation or Kahan summation mitigates it.', keywords: ['drift', 'rounding', 'kahan'] },
      { id: 'oa4-f2', question: 'How does an exponential moving average (EMA) differ in memory?', sampleGuidance: 'EMA only keeps a single scalar state (`s = alpha*x + (1-alpha)*s`), using O(1) space instead of O(k).', keywords: ['ema', 'o(1)', 'alpha'] },
      { id: 'oa4-f3', question: 'What is the time complexity per element?', sampleGuidance: 'O(1) time per element.', keywords: ['o(1)'] },
    ],
  },
  {
    id: 'openai-spiral-matrix',
    companyId: 'openai',
    title: 'Spiral Matrix Traversal',
    difficulty: 'Medium',
    topics: ['Arrays'],
    estimatedMinutes: 18,
    sourceCategory: 'Similar practice problem',
    sourceMetadata: {
      company: 'OpenAI',
      position: 'Machine Learning Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/spiral-matrix/',
      sourceLabel: 'LeetCode #54 — Spiral Matrix',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Similar pattern',
      recommendationReason: 'Clean 2D boundary-index discipline widely practiced for matrix-heavy Python coding interviews.',
      leetcodeUrl: 'https://leetcode.com/problems/spiral-matrix/',
      leetcodeLabel: 'LC 54',
    },
    description: 'Given an `m x n` matrix, return all elements in **clockwise spiral order** starting from the top-left corner.',
    simpleExplanation: 'Maintain four walls (`top`, `bottom`, `left`, `right`). Walk along each wall, then pull that wall one step inward until the walls cross!',
    examples: [{ input: 'matrix = [[1,2,3],[4,5,6],[7,8,9]]', output: '[1,2,3,6,9,8,7,4,5]' }],
    constraints: ['0 <= m, n <= 100'],
    functionName: 'spiral_order',
    starterCode: `def spiral_order(matrix: list[list[int]]) -> list[int]:
    """Return all matrix elements in clockwise spiral order."""
    # Your code here
    pass
`,
    hints: [
      'Track four boundary indices: `top, bottom, left, right`.',
      'Peel top row -> right col -> bottom row -> left col.',
      'After shrinking `top` and `right`, check `if top <= bottom:` before walking bottom row and `if left <= right:` before walking left column to avoid double-counting!',
    ],
    exampleWalkthrough: '3x3 peels `1,2,3` then `6,9` then `8,7` then `4` then center `5`.',
    referenceSolution: `def spiral_order(matrix: list[list[int]]) -> list[int]:
    if not matrix or not matrix[0]:
        return []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    out: list[int] = []
    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            out.append(matrix[top][c])
        top += 1
        for r in range(top, bottom + 1):
            out.append(matrix[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1):
                out.append(matrix[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1):
                out.append(matrix[r][left])
            left += 1
    return out
`,
    explanation: 'Boundary guards prevent revisiting single remaining rows or columns in non-square matrices.',
    timeComplexity: 'O(m * n)',
    spaceComplexity: 'O(1) auxiliary',
    visibleTests: [
      { id: 'oa5-v1', label: '3x3 matrix', args: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [1, 2, 3, 6, 9, 8, 7, 4, 5], displayInput: '3x3', displayExpected: '[1,2,3,6,9,8,7,4,5]' },
      { id: 'oa5-v2', label: '3x4 rectangular', args: [[[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]], expected: [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7], displayInput: '3x4', displayExpected: '[1,2,3,4,8,12,11,10,9,5,6,7]' },
      { id: 'oa5-v3', label: 'Boundary: empty matrix', args: [[]], expected: [], isBoundary: true, displayInput: '[]', displayExpected: '[]' },
    ],
    hiddenTests: [
      { id: 'oa5-h1', label: 'Single row', args: [[[1, 2, 3, 4]]], expected: [1, 2, 3, 4], isBoundary: true, displayInput: '1x4', displayExpected: '[1,2,3,4]' },
      { id: 'oa5-h2', label: 'Single column', args: [[[1], [2], [3]]], expected: [1, 2, 3], isBoundary: true, displayInput: '3x1', displayExpected: '[1,2,3]' },
      { id: 'oa5-h3', label: 'Single cell', args: [[[42]]], expected: [42], isBoundary: true, displayInput: '1x1', displayExpected: '[42]' },
      { id: 'oa5-h4', label: '2x2 matrix', args: [[[1, 2], [3, 4]]], expected: [1, 2, 4, 3], displayInput: '2x2', displayExpected: '[1,2,4,3]' },
      { id: 'oa5-h5', label: '4x2 tall matrix', args: [[[1, 2], [3, 4], [5, 6], [7, 8]]], expected: [1, 2, 4, 6, 8, 7, 5, 3], displayInput: '4x2', displayExpected: '[1,2,4,6,8,7,5,3]' },
    ],
    followUpQuestions: [
      { id: 'oa5-f1', question: 'Why are the `if top <= bottom:` and `if left <= right:` guards necessary?', sampleGuidance: 'Without them, a 1xN row or Nx1 column would be traversed forward and then backward a second time.', keywords: ['duplicate', 'single row', 'twice'] },
      { id: 'oa5-f2', question: 'What is the time and auxiliary space complexity?', sampleGuidance: 'O(m * n) time and O(1) extra space excluding the returned list.', keywords: ['o(m * n)', 'o(1)'] },
      { id: 'oa5-f3', question: 'How would you handle empty inner rows like `[[]]`?', sampleGuidance: 'Guard with `if not matrix or not matrix[0]: return []`.', keywords: ['matrix[0]', 'empty'] },
    ],
  },
];
