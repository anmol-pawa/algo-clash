import type { Scroll } from "@/lib/forge/types";

/** CUR §4 #24 "fast power mod". Template equals content/problems/R7/rune-surge/solution.cpp (tested). */
export const fastPowerScroll: Scroll = {
  id: "fast-power",
  cur: 24,
  title: "Scroll of the Halved Exponent",
  region: "R7",
  blurb: "Square the answer for e / 2 and fix up one odd factor, so b^e mod p takes O(log e) multiplications instead of e.",
  problemId: "rune-surge",
  template: `class Solution {
public:
    int runeSurge(int base, int n) {
        // C++ % keeps the sign of the left operand, so normalise the base into [0, MOD).
        const long long b = (static_cast<long long>(base) % MOD + MOD) % MOD;
        const long long e = n;  // widen before negating: -n overflows int when n == INT_MIN
        if (e < 0) return static_cast<int>(power(power(b, MOD - 2), -e));  // b^n = (b^-1)^|n|
        return static_cast<int>(power(b, e));
    }

private:
    static constexpr long long MOD = 1'000'000'007LL;

    // Returns b^e mod MOD for e >= 0. One recursive call per level, so O(log e) depth and work.
    long long power(long long b, long long e) {
        if (e == 0) return 1;
        const long long half = power(b, e / 2);
        const long long square = half * half % MOD;  // both factors < MOD, product < 2^63
        return e % 2 == 1 ? square * b % MOD : square;
    }
};
`,
  annotations: [
    { line: 5, note: "C++ % keeps the sign of the left operand, so -7 % MOD is negative. Adding MOD and taking % again lands every base in [0, MOD)." },
    { line: 6, note: "Widen n to long long before any negation. -n overflows int when n is INT_MIN, which is undefined behaviour." },
    { line: 7, note: "A negative exponent is the inverse raised to |n|. MOD is prime, so Fermat gives the inverse as b^(MOD-2): the same power function, reused." },
    { line: 12, note: "Write the modulus as an integer literal. 1e9 + 7 is a double, and brace-initialising a long long from it does not compile." },
    { line: 16, note: "Base case: anything to the power 0 is 1, including 0^0 here. Every recursion bottoms out here after about log2(e) halvings." },
    { line: 17, note: "Exactly one recursive call, stored in a local. Calling power(b, e / 2) twice gives the same answer but does O(e) work." },
    { line: 18, note: "Reduce after every multiply. Both factors are below MOD < 2^30, so the product fits in a long long (below 2^60) but not in an int." },
    { line: 19, note: "Odd exponents need one extra factor of b: b^e = (b^(e/2))^2 * b when e is odd, because e / 2 rounds down." },
  ],
  traceCardIds: [
    "forge-fast-power-trace-basic",
    "forge-fast-power-trace-wrap",
    "forge-fast-power-trace-negative-base",
    "forge-fast-power-trace-inverse",
    "forge-fast-power-trace-int-min",
  ],
  commonBugs: [
    "Calling power(b, e / 2) twice instead of storing it once turns O(log e) into O(e) calls.",
    "Multiplying two values below MOD in int overflows: the product needs long long, and needs reducing before the next multiply.",
    "Forgetting the odd-exponent fix-up returns b^(e - 1) for odd e.",
    "Negating n while it is still an int overflows for INT_MIN; widen first.",
    "Taking base % MOD without adding MOD back leaves negative bases negative, and the final answer falls outside [0, MOD).",
    "Writing MOD as 1e9 + 7 makes it a double: comparisons and % stop working as integer arithmetic.",
  ],
};

/** CUR §4 #23 "merge sort with an inversion count". Template equals content/problems/R7/toppled-pillars/solution.cpp (tested). */
export const mergeCountScroll: Scroll = {
  id: "merge-count",
  cur: 23,
  title: "Scroll of the Counted Merge",
  region: "R7",
  blurb: "Sort both halves, then count every cross pair in one merge: when a right element wins, it beats everything still waiting on the left.",
  problemId: "toppled-pillars",
  template: `class Solution {
public:
    long long toppledPillars(vector<int>& heights) {
        buffer_.assign(heights.size(), 0);
        return sortAndCount(heights, 0, static_cast<int>(heights.size()));
    }

private:
    vector<int> buffer_;

    // Sorts heights[lo, hi) and returns the number of inversions inside it.
    long long sortAndCount(vector<int>& a, int lo, int hi) {
        if (hi - lo <= 1) return 0;
        const int mid = lo + (hi - lo) / 2;
        long long count = sortAndCount(a, lo, mid) + sortAndCount(a, mid, hi);
        // Both halves are sorted. When a right element is placed first, it is smaller than
        // every element still waiting on the left: that is (mid - i) cross inversions.
        int i = lo, j = mid, out = lo;
        while (i < mid && j < hi) {
            if (a[i] <= a[j]) {
                buffer_[out++] = a[i++];  // ties go left: equal heights are not an inversion
            } else {
                count += mid - i;
                buffer_[out++] = a[j++];
            }
        }
        while (i < mid) buffer_[out++] = a[i++];
        while (j < hi) buffer_[out++] = a[j++];
        copy(buffer_.begin() + lo, buffer_.begin() + hi, a.begin() + lo);
        return count;
    }
};
`,
  annotations: [
    { line: 4, note: "One scratch buffer allocated once and shared by every merge. Allocating a fresh vector per call is correct but slow." },
    { line: 9, note: "The buffer is a member so the recursive helper can reach it without passing it through every call." },
    { line: 12, note: "Half-open range [lo, hi): the halves [lo, mid) and [mid, hi) never overlap and never need a +1 or -1." },
    { line: 13, note: "Base case: a range of 0 or 1 elements is sorted and holds no inversions." },
    { line: 14, note: "lo + (hi - lo) / 2 avoids overflowing lo + hi on huge indices; the halves differ in size by at most one." },
    { line: 15, note: "Inversions inside each half are counted by the recursive calls. Only cross pairs (left element, right element) are left for the merge." },
    { line: 19, note: "Standard merge loop: take the smaller front. It runs while both halves still have elements." },
    { line: 20, note: "<= sends ties left. Equal values are not an inversion, and taking the left one first means they are never counted." },
    { line: 23, note: "a[j] is smaller than a[i], and the left half is sorted, so it is smaller than all mid - i elements still waiting: that many inversions at once." },
    { line: 27, note: "Drain whichever half is left over. Neither drain adds to the count: leftover left elements were already credited, leftover right elements beat no one." },
    { line: 29, note: "Copy the merged run back so the caller sees a sorted range. Forgetting this leaves the halves unsorted for the next merge." },
  ],
  traceCardIds: [
    "forge-merge-count-trace-basic",
    "forge-merge-count-trace-ties",
    "forge-merge-count-trace-reversed",
    "forge-merge-count-trace-sorted-after",
    "forge-merge-count-trace-one-merge",
  ],
  commonBugs: [
    "Using < instead of <= in the merge counts equal pairs as inversions.",
    "Adding 1 instead of mid - i when a right element wins undercounts: it beats every remaining left element, not just one.",
    "Counting during the leftover drains double counts pairs already credited in the main loop.",
    "Storing the count in an int overflows: n = 200000 reversed has about 2 * 10^10 inversions.",
    "Forgetting to copy the buffer back means the halves are not sorted when the parent merges them, and both the order and the count go wrong.",
  ],
};

/** CUR §4 #22 "quickselect". Template equals content/problems/R7/relic-rank/solution.cpp (tested). */
export const quickselectScroll: Scroll = {
  id: "quickselect",
  cur: 22,
  title: "Scroll of the Single Side",
  region: "R7",
  blurb: "Partition around a random pivot into less, equal and greater, then keep only the side that holds the target index: expected O(n).",
  problemId: "relic-rank",
  template: `class Solution {
public:
    int relicRank(vector<int>& relics, int k) {
        // In ascending order the k-th largest sits at index n - k.
        const int target = static_cast<int>(relics.size()) - k;
        int lo = 0;
        int hi = static_cast<int>(relics.size()) - 1;
        mt19937 rng(20261201);  // random pivots make adversarial orderings unlikely to hurt
        // Quickselect: recursion into one side only, written as a loop (it is a tail call).
        while (true) {
            const int pivot = relics[uniform_int_distribution<int>(lo, hi)(rng)];
            // Three-way partition of [lo, hi]:
            // [lo, lt) < pivot, [lt, gt] == pivot, (gt, hi] > pivot, [i, gt] still unseen.
            int lt = lo, i = lo, gt = hi;
            while (i <= gt) {
                if (relics[i] < pivot) swap(relics[lt++], relics[i++]);
                else if (relics[i] > pivot) swap(relics[i], relics[gt--]);
                else ++i;
            }
            if (target < lt) hi = lt - 1;
            else if (target > gt) lo = gt + 1;
            else return pivot;  // target lands inside the block of values equal to the pivot
        }
    }
};
`,
  annotations: [
    { line: 5, note: "Translate k-th largest into an ascending index once: n - k. Every later comparison is against this fixed target." },
    { line: 8, note: "A seeded generator: random enough that sorted or adversarial inputs do not hit the O(n^2) worst case, and reproducible for debugging." },
    { line: 10, note: "Quickselect recurses into one side only, which is a tail call, so a loop replaces the recursion and the extra space is O(1)." },
    { line: 11, note: "Copy the pivot value, not its index. The partition moves elements around, so an index would soon point at something else." },
    { line: 14, note: "Three regions plus an unseen middle: [lo, lt) less, [lt, i) equal, [i, gt] unseen, (gt, hi] greater." },
    { line: 16, note: "Smaller: swap it into the less region. Both lt and i advance, because the element swapped in from lt is either itself or one already known to equal the pivot." },
    { line: 17, note: "Greater: swap it to the back and shrink gt, but do not advance i. The element that arrives at i has not been looked at yet." },
    { line: 20, note: "The target is left of the equal block: discard everything from lt onwards." },
    { line: 21, note: "The target is right of the equal block: discard everything up to gt." },
    { line: 22, note: "The target is inside the equal block, so the answer is the pivot. With many duplicates this ends the search early instead of looping." },
  ],
  traceCardIds: [
    "forge-quickselect-trace-basic",
    "forge-quickselect-trace-all-ranks",
    "forge-quickselect-trace-duplicates",
    "forge-quickselect-trace-smallest",
    "forge-quickselect-trace-negatives",
  ],
  commonBugs: [
    "Using k - 1 as the ascending index finds the k-th smallest, not the k-th largest.",
    "Advancing i after swapping with gt skips the unseen element that just arrived.",
    "A two-way partition with a fixed pivot loops forever or degrades to O(n^2) when every value is equal.",
    "Always picking relics[lo] or relics[hi] as the pivot makes sorted input O(n^2).",
    "Remembering the pivot by index instead of value compares against a moving target once the partition starts swapping.",
  ],
};
