import type { CodingChallenge } from '../../types';

export const TESLA_CHALLENGES: CodingChallenge[] = [
  {
    id: 'tesla-hamming-weight',
    companyId: 'tesla',
    title: 'Number of 1 Bits (Sensor Flag Count)',
    difficulty: 'Easy',
    topics: ['Arrays'],
    estimatedMinutes: 12,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'Tesla',
      position: 'Embedded Software Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://leetcode.com/problems/number-of-1-bits/',
      sourceLabel: 'LeetCode #191 — Number of 1 Bits',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Directly reported',
      recommendationReason: 'Bit-register popcount using Brian Kernighan’s trick is a staple Tesla firmware interview question.',
      leetcodeUrl: 'https://leetcode.com/problems/number-of-1-bits/',
      leetcodeLabel: 'LC 191',
    },
    description:
      'In vehicle telemetry, a 32-bit unsigned status register encodes active flags as `1` bits. Given a non-negative integer `n`, return the number of set (`1`) bits using **Brian Kernighan’s bitwise loop** (without converting to a binary string).',
    simpleExplanation:
      'Every time you do `n = n & (n - 1)`, you magically erase the rightmost `1` bit. Count how many erasures it takes until `n` becomes zero!',
    examples: [{ input: 'n = 11 (binary 1011)', output: '3' }],
    constraints: ['0 <= n <= 2^32 - 1'],
    functionName: 'hamming_weight',
    starterCode: `def hamming_weight(n: int) -> int:
    """Count set (1) bits in unsigned integer n using bitwise ops."""
    # Your code here
    pass
`,
    hints: [
      'Looping through all 32 bits works, but you can skip zero bits entirely.',
      'Use `n &= (n - 1)` to clear the lowest set bit.',
      'Increment a counter each iteration until `n == 0`.',
    ],
    exampleWalkthrough:
      '`11 (1011)` -> `10 (1010)` -> `8 (1000)` -> `0`. Three steps -> `3`.',
    referenceSolution: `def hamming_weight(n: int) -> int:
    count = 0
    while n:
        n &= n - 1
        count += 1
    return count
`,
    explanation: 'Brian Kernighan’s algorithm loops only as many times as there are set bits (O(k) where k <= 32).',
    timeComplexity: 'O(number of set bits)',
    spaceComplexity: 'O(1)',
    visibleTests: [
      { id: 't1-v1', label: '11 has 3 set bits', args: [11], expected: 3, displayInput: '11 (0b1011)', displayExpected: '3' },
      { id: 't1-v2', label: '128 has 1 set bit', args: [128], expected: 1, displayInput: '128 (0b10000000)', displayExpected: '1' },
      { id: 't1-v3', label: 'Boundary: 0', args: [0], expected: 0, isBoundary: true, displayInput: '0', displayExpected: '0' },
    ],
    hiddenTests: [
      { id: 't1-h1', label: 'All 32 bits set', args: [4294967295], expected: 32, isBoundary: true, displayInput: '0xFFFFFFFF', displayExpected: '32' },
      { id: 't1-h2', label: 'Alternating bits 0xAAAAAAAA', args: [2863311530], expected: 16, displayInput: '0xAAAAAAAA', displayExpected: '16' },
      { id: 't1-h3', label: 'Single bit 1', args: [1], expected: 1, isBoundary: true, displayInput: '1', displayExpected: '1' },
      { id: 't1-h4', label: '255 (one byte full)', args: [255], expected: 8, displayInput: '255 (0xFF)', displayExpected: '8' },
      { id: 't1-h5', label: '0xFFFFFFFD', args: [4294967293], expected: 31, displayInput: '0xFFFFFFFD', displayExpected: '31' },
    ],
    followUpQuestions: [
      { id: 't1-f1', question: 'Why is `n &= (n - 1)` faster than shifting 1 bit at a time on sparse registers?', sampleGuidance: 'It iterates only once per set bit instead of checking all 32 bit positions.', keywords: ['sparse', 'set bits', 'skip'] },
      { id: 't1-f2', question: 'How does hardware accelerate this on ARM/x86 CPUs?', sampleGuidance: 'Dedicated instructions like `POPCNT` (x86) or `CNT` (ARM NEON) execute it in a few cycles.', keywords: ['popcnt', 'hardware', 'instruction'] },
      { id: 't1-f3', question: 'What is a lookup-table trade-off for embedded flash memory?', sampleGuidance: 'A 256-entry byte table gives O(1) lookup per byte at the cost of 256 bytes of ROM.', keywords: ['lookup', 'table', '256'] },
    ],
  },
  {
    id: 'tesla-reverse-bits',
    companyId: 'tesla',
    title: 'Reverse 32-Bit Register',
    difficulty: 'Easy',
    topics: ['Arrays'],
    estimatedMinutes: 15,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'Tesla',
      position: 'Embedded Software Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://leetcode.com/problems/reverse-bits/',
      sourceLabel: 'LeetCode #190 — Reverse Bits',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Directly reported',
      recommendationReason: 'Hardware bit-field and shift/mask fluency is directly tested in Tesla embedded interviews.',
      leetcodeUrl: 'https://leetcode.com/problems/reverse-bits/',
      leetcodeLabel: 'LC 190',
    },
    description: 'Given a 32-bit unsigned integer `n`, reverse the order of all **32 bits** and return the resulting unsigned integer.',
    simpleExplanation: 'Build the answer bit by bit in a 32-step loop: shift your answer left by 1 to make room, copy the rightmost bit from `n`, then shift `n` right by 1.',
    examples: [{ input: 'n = 43261596', output: '964176192' }],
    constraints: ['0 <= n <= 2^32 - 1'],
    functionName: 'reverse_bits',
    starterCode: `def reverse_bits(n: int) -> int:
    """Reverse all 32 bits of unsigned integer n."""
    # Your code here
    pass
`,
    hints: [
      'Process exactly 32 iterations so leading zeros become trailing zeros.',
      'Extract the LSB with `n & 1`.',
      'Update `res = (res << 1) | (n & 1)` and `n >>= 1` 32 times.',
    ],
    exampleWalkthrough: 'MSB of `n` ends up at bit 0, and bit 0 of `n` shifts left 31 times to bit 31.',
    referenceSolution: `def reverse_bits(n: int) -> int:
    res = 0
    for _ in range(32):
        res = (res << 1) | (n & 1)
        n >>= 1
    return res
`,
    explanation: 'Shifting `res` left and appending the least-significant bit of `n` across 32 fixed iterations preserves bit width accurately.',
    timeComplexity: 'O(1) (32 iterations)',
    spaceComplexity: 'O(1)',
    visibleTests: [
      { id: 't2-v1', label: 'Standard 32-bit example', args: [43261596], expected: 964176192, displayInput: '43261596', displayExpected: '964176192' },
      { id: 't2-v2', label: 'Bit 0 becomes Bit 31', args: [1], expected: 2147483648, isBoundary: true, displayInput: '1', displayExpected: '2147483648' },
      { id: 't2-v3', label: 'Boundary: 0', args: [0], expected: 0, isBoundary: true, displayInput: '0', displayExpected: '0' },
    ],
    hiddenTests: [
      { id: 't2-h1', label: 'All 1s stays all 1s', args: [4294967295], expected: 4294967295, isBoundary: true, displayInput: '0xFFFFFFFF', displayExpected: '4294967295' },
      { id: 't2-h2', label: 'Bit 31 becomes Bit 0', args: [2147483648], expected: 1, displayInput: '0x80000000', displayExpected: '1' },
      { id: 't2-h3', label: 'Byte palindrome', args: [255], expected: 4278190080, displayInput: '0x000000FF', displayExpected: '0xFF000000' },
      { id: 't2-h4', label: 'Alternating 0xAAAAAAAA', args: [2863311530], expected: 1431655765, displayInput: '0xAAAAAAAA', displayExpected: '0x55555555' },
      { id: 't2-h5', label: 'LC sample 2', args: [4294967293], expected: 3221225471, displayInput: '4294967293', displayExpected: '3221225471' },
    ],
    followUpQuestions: [
      { id: 't2-f1', question: 'How would you optimize reversing millions of 32-bit values in C?', sampleGuidance: 'Use a 256-byte lookup table to reverse 8 bits at a time, or parallel bit-swap masks (16, 8, 4, 2, 1 bits).', keywords: ['lookup', 'mask', 'parallel'] },
      { id: 't2-f2', question: 'How does byte-swapping (endianness conversion) differ from bit reversal?', sampleGuidance: 'Endianness swap reverses the order of *bytes* (8-bit chunks) while keeping bits within each byte in the same order.', keywords: ['byte', 'endian', 'chunk'] },
      { id: 't2-f3', question: 'Why loop `range(32)` instead of `while n:`?', sampleGuidance: 'Stopping early at `n == 0` skips leading zero bits and fails to shift the already-copied bits to the high positions.', keywords: ['leading zero', 'shift'] },
    ],
  },
  {
    id: 'tesla-ring-buffer',
    companyId: 'tesla',
    title: 'Circular Ring Buffer Simulation',
    difficulty: 'Medium',
    topics: ['Arrays'],
    estimatedMinutes: 25,
    sourceCategory: 'Candidate-reported interview problem',
    sourceMetadata: {
      company: 'Tesla',
      position: 'Embedded Software Intern',
      interviewYear: '2025',
      region: 'United States',
      sourceUrl: 'https://leetcode.com/problems/design-circular-queue/',
      sourceLabel: 'LeetCode #622 — Design Circular Queue',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Directly reported',
      recommendationReason: 'Ring buffers for CAN/UART telemetry are one of the most frequently reported Tesla embedded coding tasks.',
      leetcodeUrl: 'https://leetcode.com/problems/design-circular-queue/',
      leetcodeLabel: 'LC 622',
    },
    description:
      'Implement a fixed-capacity circular ring buffer (`CircularBuffer`) using a pre-allocated list without dynamic resizing. Simulate operations via `simulate_ring_buffer(capacity, ops)` where ops are:\n- `["push", val]` -> returns `True` if added, `False` if full.\n- `["pop"]` -> removes & returns oldest value, or `-1` if empty.\n- `["peek"]` -> returns oldest value without removing, or `-1` if empty.\nReturn the list of outputs from every operation.',
    simpleExplanation:
      'Think of a fixed circle of parking spots. `head` points to the oldest car, `tail` points to the next empty spot, and `count` tells you how many spots are taken. Wrap around to index 0 using `% capacity`.',
    examples: [{ input: 'capacity = 2, ops = [["push",10],["push",20],["push",30],["pop"],["push",30],["peek"]]', output: '[True, True, False, 10, True, 20]' }],
    constraints: ['1 <= capacity <= 1000', 'Stored values are non-negative integers.'],
    functionName: 'simulate_ring_buffer',
    starterCode: `class CircularBuffer:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.buf = [0] * capacity
        self.head = 0
        self.tail = 0
        self.size = 0

    def push(self, val: int) -> bool:
        # Your code here
        return False

    def pop(self) -> int:
        # Your code here
        return -1

    def peek(self) -> int:
        # Your code here
        return -1

def simulate_ring_buffer(capacity: int, ops: list[list]) -> list:
    rb = CircularBuffer(capacity)
    out = []
    for op in ops:
        if op[0] == "push":
            out.append(rb.push(op[1]))
        elif op[0] == "pop":
            out.append(rb.pop())
        elif op[0] == "peek":
            out.append(rb.peek())
    return out
`,
    hints: [
      'Tracking `self.size` makes empty (`size == 0`) and full (`size == cap`) checks unambiguous without wasting a slot.',
      'Wrap indices cleanly using `(idx + 1) % self.cap`.',
      'On `push`: write to `buf[tail]`, advance `tail`, increment `size`. On `pop`: read `buf[head]`, advance `head`, decrement `size`.',
    ],
    exampleWalkthrough:
      'Cap 2: push 10 (`[10,_]`, size 1), push 20 (`[10,20]`, size 2), push 30 rejected (`False`), pop returns 10 (`head=1`, size 1), push 30 wraps to index 0 (`[30,20]`).',
    referenceSolution: `class CircularBuffer:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.buf = [0] * capacity
        self.head = 0
        self.tail = 0
        self.size = 0

    def push(self, val: int) -> bool:
        if self.size == self.cap:
            return False
        self.buf[self.tail] = val
        self.tail = (self.tail + 1) % self.cap
        self.size += 1
        return True

    def pop(self) -> int:
        if self.size == 0:
            return -1
        val = self.buf[self.head]
        self.head = (self.head + 1) % self.cap
        self.size -= 1
        return val

    def peek(self) -> int:
        if self.size == 0:
            return -1
        return self.buf[self.head]

def simulate_ring_buffer(capacity: int, ops: list[list]) -> list:
    rb = CircularBuffer(capacity)
    out = []
    for op in ops:
        if op[0] == "push":
            out.append(rb.push(op[1]))
        elif op[0] == "pop":
            out.append(rb.pop())
        elif op[0] == "peek":
            out.append(rb.peek())
    return out
`,
    explanation: 'Pre-allocated storage with modulo wrap-around ensures deterministic O(1) operations and zero heap allocations after init.',
    timeComplexity: 'O(1) per op',
    spaceComplexity: 'O(capacity)',
    visibleTests: [
      { id: 't3-v1', label: 'Overflow and wrap-around', args: [2, [['push', 10], ['push', 20], ['push', 30], ['pop'], ['push', 30], ['peek']]], expected: [true, true, false, 10, true, 20], displayInput: 'cap=2, 6 ops', displayExpected: '[True,True,False,10,True,20]' },
      { id: 't3-v2', label: 'Boundary: pop and peek empty', args: [3, [['pop'], ['peek']]], expected: [-1, -1], isBoundary: true, displayInput: 'cap=3, pop & peek empty', displayExpected: '[-1, -1]' },
      { id: 't3-v3', label: 'Capacity 1 cycle', args: [1, [['push', 5], ['push', 6], ['pop'], ['pop'], ['push', 7], ['peek']]], expected: [true, false, 5, -1, true, 7], isBoundary: true, displayInput: 'cap=1 cycle', displayExpected: '[True,False,5,-1,True,7]' },
    ],
    hiddenTests: [
      { id: 't3-h1', label: 'Multiple wrap-arounds', args: [3, [['push', 1], ['push', 2], ['push', 3], ['pop'], ['pop'], ['push', 4], ['push', 5], ['pop'], ['pop'], ['pop']]], expected: [true, true, true, 1, 2, true, true, 3, 4, 5], displayInput: 'cap=3 wrap', displayExpected: 'FIFO order preserved' },
      { id: 't3-h2', label: 'Store zero value safely', args: [2, [['push', 0], ['peek'], ['pop'], ['pop']]], expected: [true, 0, 0, -1], isBoundary: true, displayInput: 'value=0', displayExpected: '[True,0,0,-1]' },
      { id: 't3-h3', label: 'No operations', args: [4, []], expected: [], isBoundary: true, displayInput: '[]', displayExpected: '[]' },
      { id: 't3-h4', label: 'Repeated peek does not pop', args: [2, [['push', 42], ['peek'], ['peek'], ['pop']]], expected: [true, 42, 42, 42], displayInput: 'repeated peek', displayExpected: '[True,42,42,42]' },
      { id: 't3-h5', label: 'Fill drain refill', args: [2, [['push', 1], ['push', 2], ['pop'], ['pop'], ['push', 3], ['push', 4], ['pop']]], expected: [true, true, 1, 2, true, true, 3], displayInput: 'fill drain refill', displayExpected: '[True,True,1,2,True,True,3]' },
    ],
    followUpQuestions: [
      { id: 't3-f1', question: 'On bare-metal microcontrollers, why choose a power-of-two capacity?', sampleGuidance: 'You can replace `% capacity` (expensive integer division) with bitwise `& (capacity - 1)`.', keywords: ['bitwise', 'mask', 'modulo', 'division'] },
      { id: 't3-f2', question: 'What is `volatile` used for when an ISR pushes and the main loop pops in C?', sampleGuidance: 'It prevents the compiler from caching `head`/`tail` in CPU registers across iterations so updates from interrupts stay visible.', keywords: ['volatile', 'isr', 'interrupt', 'register'] },
      { id: 't3-f3', question: 'Why is a single-producer single-consumer (SPSC) ring buffer able to run lock-free?', sampleGuidance: 'The producer exclusively writes `tail` and the consumer exclusively writes `head`, avoiding write-write conflicts (with proper memory barriers).', keywords: ['spsc', 'lock-free', 'barrier', 'atomic'] },
    ],
  },
  {
    id: 'tesla-single-number',
    companyId: 'tesla',
    title: 'Single Packet Anomaly (XOR)',
    difficulty: 'Easy',
    topics: ['Arrays'],
    estimatedMinutes: 10,
    sourceCategory: 'Role-related exercise',
    sourceMetadata: {
      company: 'Tesla',
      position: 'Embedded Software Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/single-number/',
      sourceLabel: 'LeetCode #136 — Single Number',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Role-related',
      recommendationReason: 'Zero-memory XOR checksum reasoning directly relevant to firmware diagnostics.',
      leetcodeUrl: 'https://leetcode.com/problems/single-number/',
      leetcodeLabel: 'LC 136',
    },
    description: 'Every packet ID in `nums` appears **exactly twice** except for one unique anomaly ID. Return that single ID in **O(n) time and O(1) space**.',
    simpleExplanation: 'XORing a number with itself cancels it to zero (`a ^ a = 0`), and XORing with zero changes nothing (`x ^ 0 = x`). XOR everything together and only the lone number survives!',
    examples: [{ input: 'nums = [4, 1, 2, 1, 2]', output: '4' }],
    constraints: ['1 <= len(nums) <= 3 * 10^4'],
    functionName: 'single_number',
    starterCode: `def single_number(nums: list[int]) -> int:
    """Find the unique element in O(n) time and O(1) space."""
    # Your code here
    pass
`,
    hints: ['No hash map is allowed for O(1) space.', 'Use bitwise XOR (`^`).', 'Start `acc = 0`, fold `acc ^= x` for every `x` in `nums`.'],
    exampleWalkthrough: '`4 ^ 1 ^ 2 ^ 1 ^ 2 = 4 ^ (1 ^ 1) ^ (2 ^ 2) = 4`.',
    referenceSolution: `def single_number(nums: list[int]) -> int:
    acc = 0
    for x in nums:
        acc ^= x
    return acc
`,
    explanation: 'XOR is commutative and associative with self-inverse `x ^ x == 0`, canceling every paired element cleanly.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    visibleTests: [
      { id: 't4-v1', label: 'Unique at front', args: [[4, 1, 2, 1, 2]], expected: 4, displayInput: '[4,1,2,1,2]', displayExpected: '4' },
      { id: 't4-v2', label: 'Simple trio', args: [[2, 2, 1]], expected: 1, displayInput: '[2,2,1]', displayExpected: '1' },
      { id: 't4-v3', label: 'Boundary: single element', args: [[99]], expected: 99, isBoundary: true, displayInput: '[99]', displayExpected: '99' },
    ],
    hiddenTests: [
      { id: 't4-h1', label: 'Zero unique', args: [[5, 0, 5]], expected: 0, isBoundary: true, displayInput: '[5,0,5]', displayExpected: '0' },
      { id: 't4-h2', label: 'Negative numbers', args: [[-7, -3, -7]], expected: -3, displayInput: '[-7,-3,-7]', displayExpected: '-3' },
      { id: 't4-h3', label: 'Unique in middle', args: [[10, 20, 30, 20, 10]], expected: 30, displayInput: '[10,20,30,20,10]', displayExpected: '30' },
      { id: 't4-h4', label: 'Large IDs', args: [[100000, 999999, 100000]], expected: 999999, displayInput: 'large IDs', displayExpected: '999999' },
      { id: 't4-h5', label: 'Zeros paired', args: [[0, 0, -1]], expected: -1, isBoundary: true, displayInput: '[0,0,-1]', displayExpected: '-1' },
    ],
    followUpQuestions: [
      { id: 't4-f1', question: 'What if every number appeared *three* times except one?', sampleGuidance: 'Count set bits modulo 3 across each bit position (0..31) or use two bitmask accumulators `ones` and `twos`.', keywords: ['mod 3', 'bit position', 'ones'] },
      { id: 't4-f2', question: 'What is the time and space complexity?', sampleGuidance: 'O(n) time and O(1) space.', keywords: ['o(n)', 'o(1)'] },
      { id: 't4-f3', question: 'Does XOR overflow on 32-bit integers?', sampleGuidance: 'No, XOR operates bit-by-bit independently with no carries.', keywords: ['no', 'carry'] },
    ],
  },
  {
    id: 'tesla-merge-intervals',
    companyId: 'tesla',
    title: 'Merge Telemetry Active Windows',
    difficulty: 'Medium',
    topics: ['Sorting', 'Arrays'],
    estimatedMinutes: 18,
    sourceCategory: 'Role-related exercise',
    sourceMetadata: {
      company: 'Tesla',
      position: 'Embedded Software Intern',
      interviewYear: '2025',
      region: 'Global',
      sourceUrl: 'https://leetcode.com/problems/merge-intervals/',
      sourceLabel: 'LeetCode #56 — Merge Intervals',
      dateResearched: '2026-12-19',
      directOrSimilar: 'Role-related',
      recommendationReason: 'Useful for coalescing overlapping sensor/charging/memory address ranges.',
      leetcodeUrl: 'https://leetcode.com/problems/merge-intervals/',
      leetcodeLabel: 'LC 56',
    },
    description: 'Given a list of time/address intervals `[start, end]`, merge all overlapping or touching intervals and return the resulting sorted list.',
    simpleExplanation: 'Sort the windows by start time. Compare each new window with the last merged window—if it starts before or when the last one ends, stretch the end; otherwise start a fresh window.',
    examples: [{ input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]' }],
    constraints: ['0 <= len(intervals) <= 10^4'],
    functionName: 'merge_intervals',
    starterCode: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    """Merge all overlapping or touching intervals."""
    # Your code here
    pass
`,
    hints: [
      'Sort intervals by start time (`key=lambda x: x[0]`).',
      'Keep a `merged` output list initialized with the first interval.',
      'If `start <= merged[-1][1]`, update `merged[-1][1] = max(merged[-1][1], end)`.',
    ],
    exampleWalkthrough: '`[1,3]` + `[2,6]` -> `[1,6]`. `[8,10]` stays separate. `[15,18]` stays separate.',
    referenceSolution: `def merge_intervals(intervals: list[list[int]]) -> list[list[int]]:
    if not intervals:
        return []
    ordered = sorted(intervals, key=lambda x: (x[0], x[1]))
    merged: list[list[int]] = [[ordered[0][0], ordered[0][1]]]
    for start, end in ordered[1:]:
        if start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged
`,
    explanation: 'Sorting guarantees overlapping intervals appear consecutively so a single linear merge pass suffices.',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    visibleTests: [
      { id: 't5-v1', label: 'Standard merge', args: [[[1, 3], [2, 6], [8, 10], [15, 18]]], expected: [[1, 6], [8, 10], [15, 18]], displayInput: '[[1,3],[2,6],[8,10],[15,18]]', displayExpected: '[[1,6],[8,10],[15,18]]' },
      { id: 't5-v2', label: 'Touching endpoints', args: [[[1, 4], [4, 5]]], expected: [[1, 5]], isBoundary: true, displayInput: '[[1,4],[4,5]]', displayExpected: '[[1,5]]' },
      { id: 't5-v3', label: 'Boundary: empty', args: [[]], expected: [], isBoundary: true, displayInput: '[]', displayExpected: '[]' },
    ],
    hiddenTests: [
      { id: 't5-h1', label: 'Unsorted nested intervals', args: [[[1, 10], [2, 3], [4, 8]]], expected: [[1, 10]], displayInput: 'nested intervals', displayExpected: '[[1,10]]' },
      { id: 't5-h2', label: 'Single interval', args: [[[5, 5]]], expected: [[5, 5]], isBoundary: true, displayInput: '[[5,5]]', displayExpected: '[[5,5]]' },
      { id: 't5-h3', label: 'Reverse sorted input', args: [[[8, 10], [1, 3], [2, 9]]], expected: [[1, 10]], displayInput: 'reverse order', displayExpected: '[[1,10]]' },
      { id: 't5-h4', label: 'Disjoint intervals', args: [[[1, 2], [4, 5], [7, 8]]], expected: [[1, 2], [4, 5], [7, 8]], displayInput: 'disjoint', displayExpected: 'unchanged' },
      { id: 't5-h5', label: 'Negative bounds', args: [[[-10, -2], [-5, 3], [5, 6]]], expected: [[-10, 3], [5, 6]], displayInput: 'negative intervals', displayExpected: '[[-10,3],[5,6]]' },
    ],
    followUpQuestions: [
      { id: 't5-f1', question: 'Why use `max(merged[-1][1], end)` instead of just assigning `end`?', sampleGuidance: 'One interval can be completely contained inside the previous one (e.g. `[1, 10]` then `[2, 3]`).', keywords: ['contained', 'inside', 'max'] },
      { id: 't5-f2', question: 'What is the complexity?', sampleGuidance: 'O(n log n) time for sorting and O(n) output space.', keywords: ['n log n'] },
      { id: 't5-f3', question: 'How would you handle intervals arriving as a live stream?', sampleGuidance: 'Maintain a balanced BST / interval tree ordered by start time.', keywords: ['bst', 'interval tree', 'stream'] },
    ],
  },
];
