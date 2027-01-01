import type { DesignSpec, DriverSpec, FunctionSpec } from "@/lib/judge/harness/driver";
import type { TestCase } from "@/lib/judge/verdict";
import { meta as pouchMeta } from "../problems/R0/pouch-sum/meta";
import { meta as stretchMeta } from "../problems/R2/exact-stretches/meta";
import { meta as basinMeta } from "../problems/R2/widest-basin/meta";
import { meta as peaksMeta } from "../problems/R3/pane-peaks/meta";
import { meta as tidyMeta } from "../problems/R3/tidy-tape/meta";
import { meta as echoMeta } from "../problems/R4/echo-strand/meta";
import { meta as verseMeta } from "../problems/R4/verse-match/meta";
import { meta as burrowMeta } from "../problems/R5/burrow-cache/meta";
import { meta as flipMeta } from "../problems/R5/flip-chain/meta";
import { meta as heatMeta } from "../problems/R6/heat-wave/meta";
import { meta as hallMeta } from "../problems/R6/skyline-hall/meta";
import { meta as relicMeta } from "../problems/R7/relic-rank/meta";
import { meta as runeMeta } from "../problems/R7/rune-surge/meta";
import { meta as toppledMeta } from "../problems/R7/toppled-pillars/meta";
import { meta as ferryMeta } from "../problems/R8/ferry-ledger/meta";
import { meta as tideMeta } from "../problems/R8/tide-span/meta";
import { meta as bannerMeta } from "../problems/R9/banner-number/meta";
import { meta as herdsMeta } from "../problems/R9/three-herds/meta";

/** Everything the Forge UI needs to judge a scroll: the problem spec, statement, starter and (lazily loaded) hidden tests. */
export interface ScrollKit {
  statement: string;
  starter: string;
  spec: DriverSpec;
  parSeconds: number;
  timeLimitMs: number;
  loadTests: () => Promise<TestCase[]>;
}

/** Equals content/problems/R0/pouch-sum/problem.md (tested). */
const POUCH_STATEMENT = `# Pouch Sum

A traveller carries a pouch of coins. Coin \`i\` is worth \`coins[i]\`. The toll keeper only accepts coins worth at least \`minValue\`; all smaller coins are refused. Return the total value of the accepted coins.

## Examples

- \`coins = [5, 1, 7, 3], minValue = 4\` gives \`12\` (the 5 and the 7).
- \`coins = [2000000000, 2000000000], minValue = 1\` gives \`4000000000\`.
- \`coins = [1, 2, 3], minValue = 10\` gives \`0\`.

## Constraints

- \`0 <= coins.size() <= 100000\`
- \`0 <= coins[i] <= 2000000000\`
- \`0 <= minValue <= 2000000000\`
`;

const STRETCH_STATEMENT = `# Exact Stretches

You are given a list of integers \`nums\`, which may include negatives and zeros, and a number \`target\`. Count how many **consecutive, non-empty stretches** of the list add up to exactly \`target\`. Stretches at different positions count separately even if they hold the same values.

## Examples

- \`nums = [1, 2, 3]\`, \`target = 3\` gives \`2\` (\`[1, 2]\` and \`[3]\`).
- \`nums = [1, -1, 1, -1]\`, \`target = 0\` gives \`4\`.
- \`nums = [0, 0, 0]\`, \`target = 0\` gives \`6\`.

## Constraints

- \`0 <= nums.size() <= 200000\`
- \`-1000 <= nums[i] <= 1000\`
- \`-1000000000 <= target <= 1000000000\`

The count can exceed the range of a 32-bit integer (an array of zeros with target 0 has about 2 * 10^10 stretches). Aim for O(n) time.
`;

const BASIN_STATEMENT = `# Widest Basin

Along a canal, vertical posts stand one unit apart. The post at position \`i\` has height \`heights[i]\`. Choose any two posts and stretch a tarp between them to make a basin: its **capacity** is the distance between the posts (the difference of their positions) times the height of the **shorter** of the two. Tall posts between them do not matter.

Return the largest capacity you can get. If there are fewer than two posts, the answer is \`0\`.

## Examples

- \`heights = [1, 8, 6, 2, 5, 4, 8, 3, 7]\` gives \`49\` (the posts of height 8 and 7, seven apart).
- \`heights = [1, 1]\` gives \`1\`.
- \`heights = [4, 3, 2, 1, 4]\` gives \`16\`.

## Constraints

- \`0 <= heights.size() <= 100000\`
- \`0 <= heights[i] <= 100000\`

Note that the answer can exceed the range of a 32-bit integer. Aim for O(n) time.
`;

const TIDY_STATEMENT = `# Tidy Tape

A label printer prints one lowercase letter per tick onto a long tape, given as the string \`tape\`. A stretch of consecutive letters is **tidy** if no letter appears more than \`m\` times inside it.

Return the length of the longest tidy stretch. (With \`m = 1\` this asks for the longest stretch of all-different letters.)

## Examples

- \`tape = "abcabcbb"\`, \`m = 1\` gives \`3\` (\`"abc"\`).
- \`tape = "aabaabaa"\`, \`m = 2\` gives \`4\` (\`"baab"\`; every stretch of 5 holds at least three \`a\`).
- \`tape = "zzzz"\`, \`m = 10\` gives \`4\`.

## Constraints

- \`0 <= tape.length() <= 100000\`
- \`tape\` contains only \`a\` to \`z\`.
- \`1 <= m <= 100000\`
`;

const PEAKS_STATEMENT = `# Pane Peaks

A greenhouse roof is a row of glass panes. \`heat[i]\` is the temperature reading of pane \`i\` (it can be negative on frosty days). A cleaning frame covers exactly \`width\` neighbouring panes and starts over the first \`width\` panes. It then slides one pane to the right at a time until it reaches the last pane.

For every position of the frame, record the **hottest** reading among the panes it covers. Return all these readings in order, from the leftmost frame position to the rightmost.

## Examples

- \`heat = [2, 7, 1, 5, 3]\`, \`width = 3\` gives \`[7, 7, 5]\`.
- \`heat = [4, 4, 4]\`, \`width = 2\` gives \`[4, 4]\`.
- \`heat = [-3, -8, -1]\`, \`width = 1\` gives \`[-3, -8, -1]\`.
- \`heat = [9, 1, 2]\`, \`width = 3\` gives \`[9]\`.

## Constraints

- \`1 <= heat.size() <= 100000\`
- \`1 <= width <= heat.size()\`
- \`-1000000000 <= heat[i] <= 1000000000\`
`;

const VERSE_STATEMENT = `# Verse Match

A poet marks the rhyme of a poem with a **pattern**: one lowercase letter per line, where equal letters mean "these lines are the same word" and different letters mean "different words". A poem **fits** a pattern when letters and words pair up perfectly: the same letter always stands for the same word, and two different letters never stand for the same word.

You are given a \`pattern\` and a list of \`words\`. They may have different lengths. Return the length of the **longest prefix** (counting the first \`L\` letters against the first \`L\` words) that still fits. The empty prefix always fits.

## Examples

- \`pattern = "abba"\`, \`words = ["sun","moon","moon","sun"]\` gives \`4\`.
- \`pattern = "abba"\`, \`words = ["sun","moon","moon","star"]\` gives \`3\` (\`a\` would have to be both \`sun\` and \`star\`).
- \`pattern = "abc"\`, \`words = ["x","x"]\` gives \`1\` (\`a\` and \`b\` would both be \`x\`, and only two words exist).
- \`pattern = ""\`, \`words = ["a"]\` gives \`0\`.

## Constraints

- \`0 <= pattern.length() <= 100000\`, \`0 <= words.size() <= 100000\`
- Each word has \`1\` to \`10\` lowercase letters; the pattern has only lowercase letters.
- The total number of word characters is at most \`1000000\`.
`;

const ECHO_STATEMENT = `# Echo Strand

A lab records a strand as a string of the four letters \`A\`, \`C\`, \`G\` and \`T\`. An **echo** is a block of exactly \`k\` consecutive letters that occurs at **two or more different starting positions** (the occurrences may overlap).

Return every distinct echo exactly once, sorted in ascending alphabetical (lexicographic) order.

## Example

\`\`\`
strand = "ACGACGAC", k = 3
blocks:  ACG(0)  CGA(1)  GAC(2)  ACG(3)  CGA(4)  GAC(5)
echoes:  ["ACG", "CGA", "GAC"]

strand = "AAAAAA", k = 2   ->  ["AA"]     (starts 0..4, overlapping)
strand = "ACGT",   k = 2   ->  []
\`\`\`

## Constraints

- \`0 <= strand.length() <= 100000\`; every letter is \`A\`, \`C\`, \`G\` or \`T\`.
- \`1 <= k <= 30\`.
- If \`k > strand.length()\` there are no blocks and the answer is empty.
`;

const HEAT_STATEMENT = `# Heat Wave

A weather station logs one reading per day. For every day, the crew wants to know how long they must wait for a **strictly hotter** day.

Given the array \`temps\`, return an array \`wait\` of the same length where \`wait[i]\` is the number of days from day \`i\` to the nearest later day with a higher reading. If no later day is hotter, \`wait[i]\` is \`0\`.

## Examples

- \`temps = [30, 40, 35, 50, 45]\` gives \`[1, 2, 1, 0, 0]\`.
- \`temps = [60, 60, 60]\` gives \`[0, 0, 0]\` (equal is not hotter).
- \`temps = [9, 8, 7, 10]\` gives \`[3, 2, 1, 0]\`.

## Constraints

- \`0 <= temps.length <= 200000\`
- \`-1000000000 <= temps[i] <= 1000000000\`
`;

const HALL_STATEMENT = `# Skyline Hall

A row of walls stands side by side, each exactly one unit wide. Wall \`i\` has height \`heights[i]\`. You want to build a rectangular hall out of consecutive walls: pick a stretch of \`w\` adjacent walls; the hall's height is limited by the shortest wall in that stretch, so its floor area is \`w\` times that shortest height.

Return the largest floor area you can get from any stretch of consecutive walls. If there are no walls, return \`0\`.

## Examples

- \`heights = [2,1,5,6,2,3]\` gives \`10\` (the walls of height 5 and 6 give \`2 * 5\`).
- \`heights = [4,4,4]\` gives \`12\`.
- \`heights = [7]\` gives \`7\`.

## Constraints

- \`0 <= heights.length <= 100000\`
- \`0 <= heights[i] <= 10^9\`
- The answer can exceed 32 bits.
`;

const FLIP_STATEMENT = `# Flip Chain

A cave tunnel is a chain of lanterns. Each lantern knows only the **next** lantern deeper in the cave. The guides want the chain turned around, so the deepest lantern becomes the entrance and every lantern points back toward the old entrance.

Given \`head\`, the first node of a singly linked list, reverse the list **in place** by rewiring the \`next\` pointers (do not build a new list) and return the new head.

The node type is provided:

\`\`\`cpp
struct ListNode {
    int val;
    ListNode* next;
};
\`\`\`

## Examples

- \`head = [1,2,3,4]\` gives \`[4,3,2,1]\`.
- \`head = [7]\` gives \`[7]\`.
- \`head = []\` gives \`[]\`.

## Constraints

- \`0 <= length <= 100000\`
- \`-1000000000 <= val <= 1000000000\`
`;

const BURROW_STATEMENT = `# Burrow Cache

A burrow keeps only a few treasures near the door. Each treasure has a **key** (its label) and a **value** (how shiny it is). When the burrow is full and a new treasure arrives, the one that was **touched longest ago** is thrown out to make room. A treasure is "touched" whenever it is looked up or stored.

Design \`BurrowCache\` with these operations, each in **O(1)** average time:

- \`BurrowCache(int capacity)\`: create an empty burrow that holds at most \`capacity\` treasures.
- \`int get(int key)\`: return the value stored for \`key\`, or \`-1\` if it is not in the burrow. A successful \`get\` counts as touching the treasure.
- \`void put(int key, int value)\`: store \`value\` under \`key\`. If \`key\` is already present, replace its value; either way the treasure is now the most recently touched. If storing a **new** key would exceed \`capacity\`, first throw out the treasure that was touched longest ago.

## Example

\`\`\`
BurrowCache(2)
put(1, 10)
put(2, 20)
get(1)      -> 10   (1 is now the freshest)
put(3, 30)          (full: throws out 2, the stalest)
get(2)      -> -1
put(1, 11)          (update, nothing thrown out)
put(4, 40)          (full: throws out 3)
get(3)      -> -1
get(1)      -> 11
get(4)      -> 40
\`\`\`

## Constraints

- \`1 <= capacity <= 100000\`
- \`0 <= key <= 1000000000\`, \`0 <= value <= 1000000000\`
- Up to \`200000\` operations in total.
- Keys can be huge, so a plain array indexed by key will not fit.
`;

const RUNE_STATEMENT = `# Rune Surge

A ruin rune holds a power of \`1\`. Each **surge** multiplies its power by \`base\`; each **ebb** divides its power by \`base\`. You are given \`base\` and a signed count \`n\`: a positive \`n\` means \`n\` surges, a negative \`n\` means \`-n\` ebbs, and \`n = 0\` leaves the power at \`1\`. In other words, the final power is \`base\` raised to the integer power \`n\`.

The numbers get huge, so report the power modulo the prime \`P = 1000000007\`, as a value in \`0..P-1\`. Dividing by \`base\` modulo \`P\` means multiplying by its **modular inverse**: the unique \`v\` in \`1..P-1\` with \`base * v ≡ 1 (mod P)\`. Because \`P\` is prime and \`base\` is not a multiple of \`P\`, that inverse is \`base^(P-2) mod P\`.

\`n\` can be as large as \`2^31 - 1\` in size, so repeating one multiplication per surge is far too slow. Aim for \`O(log |n|)\` multiplications.

## Examples

- \`base = 3, n = 4\` gives \`81\`.
- \`base = 2, n = 10\` gives \`1024\`.
- \`base = 2, n = -1\` gives \`500000004\`, because \`2 * 500000004 = 1000000008 ≡ 1 (mod P)\`.
- \`base = -2, n = 3\` gives \`999999999\`, which is \`-8\` taken into \`0..P-1\`.
- \`base = 0, n = 0\` gives \`1\` (zero surges leave the power untouched).

## Constraints

- \`-10^9 <= base <= 10^9\`
- \`-2^31 <= n <= 2^31 - 1\` (\`n\` is a 32-bit \`int\`)
- If \`n < 0\` then \`base != 0\`
`;

const TOPPLED_STATEMENT = `# Toppled Pillars

A row of stone pillars stands in the ruins, numbered left to right. An earthquake topples a pillar onto any shorter pillar to its right, and the archivists record one **toppled pair** for every pair of positions \`i < j\` where \`heights[i] > heights[j]\`. Pillars of equal height do not form a pair.

Given the array \`heights\`, return the number of toppled pairs. You may rearrange \`heights\` in place.

## Examples

- \`heights = [5,1,4,2]\` gives \`4\`: the pairs are (5,1), (5,4), (5,2) and (4,2).
- \`heights = [1,2,3]\` gives \`0\`.
- \`heights = [3,3,1]\` gives \`2\`: each 3 falls onto the 1, and the two 3s do not count.
- \`heights = [2,9,4,4,1]\` gives \`6\`.

## Constraints

- \`1 <= heights.length <= 200000\`
- \`-10^9 <= heights[i] <= 10^9\`
- The answer can exceed \`2^31 - 1\`; return it as a 64-bit integer.
`;

const RELIC_STATEMENT = `# Relic Rank

The ruins' vault keeps a list of relic values. The curator wants only one number: the value that would sit in position \`k\` if the relics were lined up from the most valuable to the least valuable. Equal values occupy separate positions, so the answer is the \`k\`-th largest **in sorted order**, not the \`k\`-th largest distinct value.

Given the array \`relics\` and the integer \`k\`, return that value. You may rearrange \`relics\` in place.

Sorting everything works, but you only need one position. Aim for expected \`O(n)\` time.

## Examples

- \`relics = [4,9,1,7,3], k = 2\` gives \`7\`.
- \`relics = [5,5,5,2], k = 3\` gives \`5\` (the three 5s fill positions 1 to 3).
- \`relics = [6,2,8,2,8,1], k = 4\` gives \`2\`.
- \`relics = [-3], k = 1\` gives \`-3\`.

## Constraints

- \`1 <= k <= relics.length <= 200000\`
- \`-10^9 <= relics[i] <= 10^9\`
`;

/** Equals content/problems/R8/tide-span/problem.md (tested). */
const TIDE_STATEMENT = `# Tide Span

The harbour master logs the tide gauge every hour and keeps the log sorted from the lowest reading to the highest, so equal readings sit next to each other. Captains ask the same kind of question again and again: "for which stretch of the log did the gauge read exactly \`h\`?"

Given the sorted \`readings\` and a list of \`queries\`, return one pair per query. For query \`h\`, the pair is \`[first, last]\`: the smallest and the largest index \`i\` with \`readings[i] == h\`. If \`h\` never appears, the pair is \`[-1, -1]\`.

The log is long and the questions are many, and a single reading can repeat for most of the log. Answer each query in \`O(log n)\`.

## Examples

- \`readings = [2,4,4,4,7,9], queries = [4,7,5]\` gives \`[[1,3],[4,4],[-1,-1]]\`.
- \`readings = [3,3,3], queries = [3,1,8]\` gives \`[[0,2],[-1,-1],[-1,-1]]\`.
- \`readings = [], queries = [6]\` gives \`[[-1,-1]]\`.

## Constraints

- \`0 <= readings.size() <= 100000\`, sorted in non-decreasing order
- \`0 <= queries.size() <= 100000\`
- \`-10^9 <= readings[i], queries[j] <= 10^9\`
`;

/** Equals content/problems/R8/ferry-ledger/problem.md (tested). */
const FERRY_STATEMENT = `# Ferry Ledger

A single ferry must carry a line of crates across the bay, and the dock ledger fixes their order: crate \`0\` goes first, then crate \`1\`, and so on. Each day the ferry makes one crossing. It loads crates from the front of the line, in order, for as long as the total weight on board stays within its **capacity**, then sails. Crates are never split or reordered.

Given the crate weights \`crates\` and the number of \`days\` available, return the **smallest capacity** that gets every crate across within \`days\` crossings.

## Examples

- \`crates = [3,1,4,1,5,9,2,6], days = 3\` gives \`14\` (\`[3,1,4,1,5]\`, \`[9,2]\`, \`[6]\`; capacity 13 would need four crossings).
- \`crates = [7,2,5,10,8], days = 2\` gives \`18\` (\`[7,2,5]\`, \`[10,8]\`).
- \`crates = [4,4,4], days = 3\` gives \`4\` (one crate per crossing).
- \`crates = [1000000000,1000000000], days = 1\` gives \`2000000000\`.

## Constraints

- \`1 <= crates.size() <= 100000\`
- \`1 <= days <= crates.size()\`
- \`1 <= crates[i] <= 10^9\`
`;

/** Equals content/problems/R9/three-herds/problem.md (tested). */
const HERDS_STATEMENT = `# Three Herds

On the Sorting Steppes, three herds have wandered into one long line. Every animal wears a tag: \`0\` for a goat, \`1\` for a sheep and \`2\` for a yak. The gate at the front of the line needs all the goats first, then all the sheep, then all the yaks.

Given the array \`line\` of tags, rearrange it **in place** into that order. The method returns nothing: the judge looks at \`line\` after your call. Do not call a library sort. Aim for a **single pass** over the line with only a constant amount of extra memory.

## Examples

- \`line = [2,0,1]\` becomes \`[0,1,2]\`.
- \`line = [1,2,0,2,1,0]\` becomes \`[0,0,1,1,2,2]\`.
- \`line = [1,0]\` becomes \`[0,1]\`.
- \`line = [2,2,2,2]\` stays \`[2,2,2,2]\`.

## Constraints

- \`1 <= line.size() <= 100000\`
- \`line[i]\` is \`0\`, \`1\` or \`2\`
`;

/** Equals content/problems/R9/banner-number/problem.md (tested). */
const BANNER_STATEMENT = `# Banner Number

The herders of the Sorting Steppes paint numbers on wooden plates and hang them side by side on one long pole. Read from left to right, the plates form a single huge number. Plates can be hung in any order, but a plate is never split or turned round, and every plate must be used.

Given the plate numbers \`plates\`, return the **largest number** the pole can show, as a string (it can be far too long for any integer type). The result must not have extra leading zeros: if every plate is \`0\`, return \`"0"\`.

## Examples

- \`plates = [4,45,9]\` gives \`"9454"\` (\`9\`, \`45\`, \`4\`).
- \`plates = [12,121]\` gives \`"12121"\` (\`12\` then \`121\`; the other order gives \`12112\`).
- \`plates = [31,3,30,5]\` gives \`"533130"\`.
- \`plates = [0,0,0]\` gives \`"0"\`.

## Constraints

- \`1 <= plates.size() <= 20000\`
- \`0 <= plates[i] <= 10^9\`
`;

export const scrollKits: Record<string, ScrollKit> = {
  accumulate: {
    statement: POUCH_STATEMENT,
    starter: `class Solution {
public:
    long long pouchSum(vector<int> coins, int minValue) {
        // write the scroll from memory
    }
};
`,
    spec: pouchMeta.spec as FunctionSpec,
    parSeconds: pouchMeta.parSeconds,
    timeLimitMs: pouchMeta.timeLimitMs,
    // The 3 MB test file is its own chunk, fetched when a scroll is opened.
    loadTests: async () => (await import("../problems/R0/pouch-sum/tests.json")).default as TestCase[],
  },
  "prefix-hash": {
    statement: STRETCH_STATEMENT,
    starter: `class Solution {
public:
    long long countStretches(vector<int> nums, long long target) {
        // write the scroll from memory
    }
};
`,
    spec: stretchMeta.spec as FunctionSpec,
    parSeconds: stretchMeta.parSeconds,
    timeLimitMs: stretchMeta.timeLimitMs,
    loadTests: async () => (await import("../problems/R2/exact-stretches/tests.json")).default as TestCase[],
  },
  "opposite-pointers": {
    statement: BASIN_STATEMENT,
    starter: `class Solution {
public:
    long long bestBasin(vector<int> heights) {
        // write the scroll from memory
    }
};
`,
    spec: basinMeta.spec as FunctionSpec,
    parSeconds: basinMeta.parSeconds,
    timeLimitMs: basinMeta.timeLimitMs,
    loadTests: async () => (await import("../problems/R2/widest-basin/tests.json")).default as TestCase[],
  },
  "variable-window": {
    statement: TIDY_STATEMENT,
    starter: `class Solution {
public:
    int longestTidy(string tape, int m) {
        // write the scroll from memory
    }
};
`,
    spec: tidyMeta.spec as FunctionSpec,
    parSeconds: tidyMeta.parSeconds,
    timeLimitMs: tidyMeta.timeLimitMs,
    loadTests: async () => (await import("../problems/R3/tidy-tape/tests.json")).default as TestCase[],
  },
  "monotonic-deque": {
    statement: PEAKS_STATEMENT,
    starter: `class Solution {
public:
    vector<int> paneMaxima(vector<int> heat, int width) {
        // write the scroll from memory
    }
};
`,
    spec: peaksMeta.spec as FunctionSpec,
    parSeconds: peaksMeta.parSeconds,
    timeLimitMs: peaksMeta.timeLimitMs,
    loadTests: async () => (await import("../problems/R3/pane-peaks/tests.json")).default as TestCase[],
  },
  "two-way-map": {
    statement: VERSE_STATEMENT,
    starter: `class Solution {
public:
    int matchingPrefix(string pattern, vector<string> words) {
        // write the scroll from memory
    }
};
`,
    spec: verseMeta.spec as FunctionSpec,
    parSeconds: verseMeta.parSeconds,
    timeLimitMs: verseMeta.timeLimitMs,
    loadTests: async () => (await import("../problems/R4/verse-match/tests.json")).default as TestCase[],
  },
  "rolling-key": {
    statement: ECHO_STATEMENT,
    starter: `class Solution {
public:
    vector<string> echoes(string strand, int k) {
        // write the scroll from memory
    }
};
`,
    spec: echoMeta.spec as FunctionSpec,
    parSeconds: echoMeta.parSeconds,
    timeLimitMs: echoMeta.timeLimitMs,
    loadTests: async () => (await import("../problems/R4/echo-strand/tests.json")).default as TestCase[],
  },
  "next-greater": {
    statement: HEAT_STATEMENT,
    starter: `class Solution {
public:
    vector<int> waitDays(vector<int>& temps) {
        // write the scroll from memory
    }
};
`,
    spec: heatMeta.spec as FunctionSpec,
    parSeconds: heatMeta.parSeconds,
    timeLimitMs: heatMeta.timeLimitMs,
    loadTests: async () => (await import("../problems/R6/heat-wave/tests.json")).default as TestCase[],
  },
  "sentinel-sweep": {
    statement: HALL_STATEMENT,
    starter: `class Solution {
public:
    long long largestHall(vector<int>& heights) {
        // write the scroll from memory
    }
};
`,
    spec: hallMeta.spec as FunctionSpec,
    parSeconds: hallMeta.parSeconds,
    timeLimitMs: hallMeta.timeLimitMs,
    loadTests: async () => (await import("../problems/R6/skyline-hall/tests.json")).default as TestCase[],
  },
  "list-reversal": {
    statement: FLIP_STATEMENT,
    starter: `class Solution {
public:
    ListNode* flipChain(ListNode* head) {
        // write the scroll from memory
    }
};
`,
    spec: flipMeta.spec as FunctionSpec,
    parSeconds: flipMeta.parSeconds,
    timeLimitMs: flipMeta.timeLimitMs,
    loadTests: async () => (await import("../problems/R5/flip-chain/tests.json")).default as TestCase[],
  },
  "lru-cache": {
    statement: BURROW_STATEMENT,
    starter: `class BurrowCache {
public:
    explicit BurrowCache(int capacity) {
        // write the scroll from memory
    }

    int get(int key) {
    }

    void put(int key, int value) {
    }
};
`,
    spec: burrowMeta.spec as DesignSpec,
    parSeconds: burrowMeta.parSeconds,
    timeLimitMs: burrowMeta.timeLimitMs,
    loadTests: async () => (await import("../problems/R5/burrow-cache/tests.json")).default as TestCase[],
  },
  "fast-power": {
    statement: RUNE_STATEMENT,
    starter: `class Solution {
public:
    int runeSurge(int base, int n) {
        // write the scroll from memory
    }
};
`,
    spec: runeMeta.spec as FunctionSpec,
    parSeconds: runeMeta.parSeconds,
    timeLimitMs: runeMeta.timeLimitMs,
    loadTests: async () => (await import("../problems/R7/rune-surge/tests.json")).default as TestCase[],
  },
  "merge-count": {
    statement: TOPPLED_STATEMENT,
    starter: `class Solution {
public:
    long long toppledPillars(vector<int>& heights) {
        // write the scroll from memory
    }
};
`,
    spec: toppledMeta.spec as FunctionSpec,
    parSeconds: toppledMeta.parSeconds,
    timeLimitMs: toppledMeta.timeLimitMs,
    loadTests: async () => (await import("../problems/R7/toppled-pillars/tests.json")).default as TestCase[],
  },
  "quickselect": {
    statement: RELIC_STATEMENT,
    starter: `class Solution {
public:
    int relicRank(vector<int>& relics, int k) {
        // write the scroll from memory
    }
};
`,
    spec: relicMeta.spec as FunctionSpec,
    parSeconds: relicMeta.parSeconds,
    timeLimitMs: relicMeta.timeLimitMs,
    loadTests: async () => (await import("../problems/R7/relic-rank/tests.json")).default as TestCase[],
  },
  "lower-bound": {
    statement: TIDE_STATEMENT,
    starter: `class Solution {
public:
    vector<vector<int>> tideSpan(const vector<int>& readings, const vector<int>& queries) {
        // write the scroll from memory
    }
};
`,
    spec: tideMeta.spec as FunctionSpec,
    parSeconds: tideMeta.parSeconds,
    timeLimitMs: tideMeta.timeLimitMs,
    loadTests: async () => (await import("../problems/R8/tide-span/tests.json")).default as TestCase[],
  },
  "answer-search": {
    statement: FERRY_STATEMENT,
    starter: `class Solution {
public:
    long long ferryLedger(const vector<int>& crates, int days) {
        // write the scroll from memory
    }
};
`,
    spec: ferryMeta.spec as FunctionSpec,
    parSeconds: ferryMeta.parSeconds,
    timeLimitMs: ferryMeta.timeLimitMs,
    loadTests: async () => (await import("../problems/R8/ferry-ledger/tests.json")).default as TestCase[],
  },
  "three-way-partition": {
    statement: HERDS_STATEMENT,
    starter: `class Solution {
public:
    void threeHerds(vector<int>& line) {
        // write the scroll from memory
    }
};
`,
    spec: herdsMeta.spec as FunctionSpec,
    parSeconds: herdsMeta.parSeconds,
    timeLimitMs: herdsMeta.timeLimitMs,
    loadTests: async () => (await import("../problems/R9/three-herds/tests.json")).default as TestCase[],
  },
  "pairwise-order": {
    statement: BANNER_STATEMENT,
    starter: `class Solution {
public:
    string bannerNumber(const vector<int>& plates) {
        // write the scroll from memory
    }
};
`,
    spec: bannerMeta.spec as FunctionSpec,
    parSeconds: bannerMeta.parSeconds,
    timeLimitMs: bannerMeta.timeLimitMs,
    loadTests: async () => (await import("../problems/R9/banner-number/tests.json")).default as TestCase[],
  },
};
