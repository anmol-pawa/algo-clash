import type { Card } from "@/lib/cards/types";

/** Trace-tier questions for the R7 Forge scrolls (GDD §6.4). Outputs are computed by g++; each program embeds the scroll's template. */
const POWER = `#include <climits>
#include <iostream>
using namespace std;

class Solution {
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
`;

const MERGE = `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

class Solution {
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

void show(const vector<int>& v) {
    for (size_t i = 0; i < v.size(); ++i) cout << (i == 0 ? "" : " ") << v[i];
    cout << "\\n";
}
`;

const SELECT = `#include <iostream>
#include <random>
#include <utility>
#include <vector>
using namespace std;

class Solution {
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
`;

const tag = (scroll: string) => ["forge", scroll, "trace"];

export const forgeR7Cards: Card[] = [
  {
    id: "forge-fast-power-trace-basic", kind: "trace", region: "R7", tags: tag("fast-power"),
    prompt: "What does this program print?",
    code: `${POWER}
int main() {
    Solution s;
    cout << s.runeSurge(3, 5) << ' ' << s.runeSurge(2, 10) << ' ' << s.runeSurge(7, 0) << '\\n';
}
`,
    explanation: "Small powers never reach MOD, so the answers are the plain powers: 3^5 = 243, 2^10 = 1024, and any base to the power 0 is 1. Output: 243 1024 1.",
  },
  {
    id: "forge-fast-power-trace-wrap", kind: "trace", region: "R7", tags: tag("fast-power"),
    prompt: "These powers pass MOD = 1000000007. What is printed?",
    code: `${POWER}
int main() {
    Solution s;
    cout << s.runeSurge(2, 29) << ' ' << s.runeSurge(2, 30) << ' ' << s.runeSurge(2, 31) << '\\n';
}
`,
    explanation: "2^29 = 536870912 is below MOD, so it is printed as is. 2^30 = 1073741824 is MOD + 73741817, so it reduces to 73741817. 2^31 = 2147483648 is 2 * MOD + 147483634, so it reduces to 147483634. Output: 536870912 73741817 147483634.",
  },
  {
    id: "forge-fast-power-trace-negative-base", kind: "trace", region: "R7", tags: tag("fast-power"),
    prompt: "Negative bases. What is printed?",
    code: `${POWER}
int main() {
    Solution s;
    cout << s.runeSurge(-2, 3) << ' ' << s.runeSurge(-2, 4) << ' ' << s.runeSurge(-1, 7) << '\\n';
}
`,
    explanation: "The base is normalised first: -2 becomes MOD - 2. (-2)^3 = -8, reported as MOD - 8 = 999999999. (-2)^4 = 16 is positive. (-1)^7 = -1, reported as MOD - 1 = 1000000006. Output: 999999999 16 1000000006.",
  },
  {
    id: "forge-fast-power-trace-inverse", kind: "trace", region: "R7", tags: tag("fast-power"),
    prompt: "A negative exponent means an inverse. What is printed?",
    code: `${POWER}
int main() {
    Solution s;
    const long long half = s.runeSurge(2, -1);
    const long long quarter = s.runeSurge(2, -2);
    cout << half << ' ' << half * 2 % 1000000007 << ' ' << (half * half % 1000000007 == quarter) << '\\n';
}
`,
    explanation: "2^-1 is the v with 2v = 1 (mod P): v = 500000004, since 2 * 500000004 = P + 1. Multiplying it back by 2 gives 1. Squaring the inverse of 2 gives the inverse of 4, which is exactly 2^-2, so the comparison prints 1. Output: 500000004 1 1.",
  },
  {
    id: "forge-fast-power-trace-int-min", kind: "trace", region: "R7", tags: tag("fast-power"),
    prompt: "The extreme exponents. What is printed?",
    code: `${POWER}
int main() {
    Solution s;
    cout << s.runeSurge(-1, INT_MIN) << ' ' << s.runeSurge(-1, INT_MAX) << ' ' << s.runeSurge(1, INT_MIN) << '\\n';
}
`,
    explanation: "INT_MIN = -2^31 is widened to long long before it is negated, so -e = 2^31 is safe. (-1) to an even power is 1, and its inverse is also 1. INT_MAX is odd, so (-1)^INT_MAX = -1, reported as 1000000006. 1 to any power is 1. Output: 1 1000000006 1.",
  },
  {
    id: "forge-merge-count-trace-basic", kind: "trace", region: "R7", tags: tag("merge-count"),
    prompt: "What does this program print?",
    code: `${MERGE}
int main() {
    vector<int> h = {3, 1, 2, 5, 4};
    cout << Solution().toppledPillars(h) << '\\n';
}
`,
    explanation: "The pairs i < j with h[i] > h[j] are (3,1), (3,2) and (5,4). Output: 3.",
  },
  {
    id: "forge-merge-count-trace-ties", kind: "trace", region: "R7", tags: tag("merge-count"),
    prompt: "Equal heights. What is printed?",
    code: `${MERGE}
int main() {
    vector<int> h = {2, 2, 1, 2};
    cout << Solution().toppledPillars(h) << '\\n';
}
`,
    explanation: "Only strictly greater pairs count. Each of the first two 2s is greater than the 1 after it, and no pair of 2s counts, because <= sends ties to the left without counting. Output: 2.",
  },
  {
    id: "forge-merge-count-trace-reversed", kind: "trace", region: "R7", tags: tag("merge-count"),
    prompt: "Fully reversed rows. What is printed?",
    code: `${MERGE}
int main() {
    vector<int> small = {6, 5, 4, 3, 2, 1};
    vector<int> big(100000);
    for (int i = 0; i < 100000; ++i) big[i] = 100000 - i;
    cout << Solution().toppledPillars(small) << ' ' << Solution().toppledPillars(big) << '\\n';
}
`,
    explanation: "In a strictly decreasing row every pair is an inversion: n(n - 1) / 2. That is 15 for n = 6 and 4999950000 for n = 100000, which is more than twice INT_MAX, so the count must be a long long. Output: 15 4999950000.",
  },
  {
    id: "forge-merge-count-trace-sorted-after", kind: "trace", region: "R7", tags: tag("merge-count"),
    prompt: "The function sorts as it counts. What is printed?",
    code: `${MERGE}
int main() {
    vector<int> h = {4, 1, 3, 1};
    cout << Solution().toppledPillars(h) << '\\n';
    show(h);
}
`,
    explanation: "Inversions: (4,1), (4,3), (4,1) and (3,1) make 4. The vector is taken by reference and every merge copies its buffer back, so the caller sees it sorted afterwards: 1 1 3 4.",
  },
  {
    id: "forge-merge-count-trace-one-merge", kind: "trace", region: "R7", tags: tag("merge-count"),
    prompt: "Both halves are already sorted, so only the top-level merge counts anything. What is printed?",
    code: `${MERGE}
int main() {
    vector<int> h = {1, 4, 6, 2, 3, 5};
    cout << Solution().toppledPillars(h) << '\\n';
}
`,
    explanation: "The merge of [1, 4, 6] and [2, 3, 5]: 2 wins while 4 and 6 wait (mid - i = 2), 3 wins while 4 and 6 wait (2 more), and 5 wins while only 6 waits (1 more). Total: 5.",
  },
  {
    id: "forge-quickselect-trace-basic", kind: "trace", region: "R7", tags: tag("quickselect"),
    prompt: "What does this program print?",
    code: `${SELECT}
int main() {
    vector<int> a = {4, 9, 1, 7, 3};
    vector<int> b = a;
    vector<int> c = a;
    cout << Solution().relicRank(a, 1) << ' ' << Solution().relicRank(b, 3) << ' ' << Solution().relicRank(c, 5) << '\\n';
}
`,
    explanation: "From largest to smallest the relics are 9 7 4 3 1. The 1st largest is 9, the 3rd is 4 and the 5th is the minimum, 1. Output: 9 4 1.",
  },
  {
    id: "forge-quickselect-trace-all-ranks", kind: "trace", region: "R7", tags: tag("quickselect"),
    prompt: "Every rank in turn. What is printed?",
    code: `${SELECT}
int main() {
    const vector<int> relics = {6, 2, 8, 2, 8, 1};
    for (int k = 1; k <= 6; ++k) {
        vector<int> copy = relics;
        cout << Solution().relicRank(copy, k) << (k == 6 ? '\\n' : ' ');
    }
}
`,
    explanation: "Equal values take separate positions, so ranks 1 to 6 read off the descending order 8 8 6 2 2 1. Output: 8 8 6 2 2 1.",
  },
  {
    id: "forge-quickselect-trace-duplicates", kind: "trace", region: "R7", tags: tag("quickselect"),
    prompt: "Lots of equal values. What is printed?",
    code: `${SELECT}
int main() {
    vector<int> same = {5, 5, 5, 5};
    vector<int> mostly = {7, 7, 3, 7};
    cout << Solution().relicRank(same, 2) << ' ' << Solution().relicRank(mostly, 4) << '\\n';
}
`,
    explanation: "All 5s: the first partition puts everything in the equal block, the target is inside it, and the pivot 5 is returned at once. In 7 7 7 3 (descending) the 4th largest is 3. Output: 5 3.",
  },
  {
    id: "forge-quickselect-trace-smallest", kind: "trace", region: "R7", tags: tag("quickselect"),
    prompt: "Reuse the k-th largest function for the k-th smallest. What is printed?",
    code: `${SELECT}
int main() {
    vector<int> v = {10, 40, 20, 30, 50};
    const int n = static_cast<int>(v.size());
    const int k = 2;  // we want the 2nd smallest
    cout << Solution().relicRank(v, n - k + 1) << '\\n';
}
`,
    explanation: "The k-th smallest is the (n - k + 1)-th largest. With n = 5 and k = 2 that is the 4th largest of 50 40 30 20 10, which is 20, the 2nd smallest. Output: 20.",
  },
  {
    id: "forge-quickselect-trace-negatives", kind: "trace", region: "R7", tags: tag("quickselect"),
    prompt: "Negative values. What is printed?",
    code: `${SELECT}
int main() {
    vector<int> a = {-5, 0, -2, 3};
    vector<int> b = a;
    cout << Solution().relicRank(a, 2) << ' ' << Solution().relicRank(b, 4) << '\\n';
}
`,
    explanation: "Descending: 3 0 -2 -5. The 2nd largest is 0 and the 4th (the minimum) is -5. The partition only compares values, so signs need no special care. Output: 0 -5.",
  },
];
