import type { Card } from "@/lib/cards/types";

/** Trace-tier questions for the R8 Forge scrolls (GDD §6.4). Outputs are computed by g++; each program embeds the scroll's template. */
const TIDE = `#include <iostream>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<int>> tideSpan(const vector<int>& readings, const vector<int>& queries) {
        vector<vector<int>> spans;
        spans.reserve(queries.size());
        const int n = static_cast<int>(readings.size());
        for (const int h : queries) {
            const int first = firstAtLeast(readings, h);
            if (first == n || readings[first] != h) {
                spans.push_back({-1, -1});
                continue;
            }
            // The run of h ends just before the first reading that is strictly greater.
            spans.push_back({first, firstGreater(readings, h) - 1});
        }
        return spans;
    }

private:
    // Half-open search over [lo, hi): everything left of lo is < h, everything from hi on is >= h.
    static int firstAtLeast(const vector<int>& a, int h) {
        int lo = 0;
        int hi = static_cast<int>(a.size());
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            if (a[mid] < h) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // Same template, but equal readings now belong to the left side.
    static int firstGreater(const vector<int>& a, int h) {
        int lo = 0;
        int hi = static_cast<int>(a.size());
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            if (a[mid] <= h) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
};

void show(const vector<vector<int>>& spans) {
    for (size_t i = 0; i < spans.size(); ++i) cout << (i == 0 ? "" : " ") << spans[i][0] << ',' << spans[i][1];
    cout << "\\n";
}
`;

const FERRY = `#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>
using namespace std;

class Solution {
public:
    long long ferryLedger(const vector<int>& crates, int days) {
        // Below the heaviest crate nothing works; at the total weight one crossing is enough.
        long long lo = *max_element(crates.begin(), crates.end());
        long long hi = accumulate(crates.begin(), crates.end(), 0LL);
        // Invariant: hi always works, and every capacity below lo fails.
        while (lo < hi) {
            const long long mid = lo + (hi - lo) / 2;
            if (crossingsNeeded(crates, mid) <= days) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

private:
    // Greedy check: fill each crossing as far as the capacity allows. Needs capacity >= max crate.
    static int crossingsNeeded(const vector<int>& crates, long long capacity) {
        int crossings = 1;
        long long load = 0;
        for (const int w : crates) {
            if (load + w > capacity) {
                ++crossings;
                load = 0;
            }
            load += w;
        }
        return crossings;
    }
};
`;

const tag = (scroll: string) => ["forge", scroll, "trace"];

export const forgeR8Cards: Card[] = [
  {
    id: "forge-lower-bound-trace-basic", kind: "trace", region: "R8", tags: tag("lower-bound"),
    prompt: "Each pair prints as first,last. What does this program print?",
    code: `${TIDE}
int main() {
    show(Solution().tideSpan({2, 4, 4, 4, 7, 9}, {4, 9, 2, 5}));
}
`,
    explanation: "The 4s fill indices 1 to 3. The 9 is alone at the last index, 5, and the 2 alone at index 0. 5 is absent: its lower bound is index 4 (the 7), which is not 5, so the pair is -1,-1. Output: 1,3 5,5 0,0 -1,-1.",
  },
  {
    id: "forge-lower-bound-trace-edges", kind: "trace", region: "R8", tags: tag("lower-bound"),
    prompt: "Queries off both ends, and an empty log. What is printed?",
    code: `${TIDE}
int main() {
    show(Solution().tideSpan({5, 5, 5, 5}, {5, 4, 6}));
    show(Solution().tideSpan({}, {0}));
}
`,
    explanation: "5 covers every index, 0 to 3. For 4 the lower bound is index 0, which holds a 5, so 4 is absent. For 6 the lower bound is n = 4, one past the end: the first == n check stops the read of readings[4]. In the empty log every lower bound is n = 0. Output: 0,3 -1,-1 -1,-1 then -1,-1.",
  },
  {
    id: "forge-lower-bound-trace-run", kind: "trace", region: "R8", tags: tag("lower-bound"),
    prompt: "last - first + 1 counts the copies of a value. What is printed?",
    code: `${TIDE}
int main() {
    // A long run: 3 ones, 5000 sevens, 2 nines.
    vector<int> readings(3, 1);
    readings.insert(readings.end(), 5000, 7);
    readings.insert(readings.end(), 2, 9);
    const vector<int> queries = {7, 9, 1, 8};
    const auto spans = Solution().tideSpan(readings, queries);
    for (size_t i = 0; i < spans.size(); ++i) {
        const int count = spans[i][0] == -1 ? 0 : spans[i][1] - spans[i][0] + 1;
        cout << (i == 0 ? "" : " ") << count;
    }
    cout << "\\n";
}
`,
    explanation: "The 7s run from index 3 to 5002, so 5002 - 3 + 1 = 5000 copies, found with two searches of about 13 probes each instead of a 5000-step walk. The 9s are 2 copies, the 1s 3, and 8 is absent. Output: 5000 2 3 0.",
  },
  {
    id: "forge-lower-bound-trace-window", kind: "trace", region: "R8", tags: tag("lower-bound"),
    prompt: "This copy of the firstAtLeast loop prints its window before each probe. What is printed?",
    code: `${TIDE}
// The same loop as firstAtLeast, printing the window [lo, hi) before each probe.
int tracedFirstAtLeast(const vector<int>& a, int h) {
    int lo = 0;
    int hi = static_cast<int>(a.size());
    while (lo < hi) {
        const int mid = lo + (hi - lo) / 2;
        cout << '[' << lo << ',' << hi << ") mid=" << mid << "\\n";
        if (a[mid] < h) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main() {
    const int answer = tracedFirstAtLeast({1, 3, 3, 5, 8, 9}, 4);
    cout << "answer " << answer << "\\n";
}
`,
    explanation: "[0,6): mid 3 holds 5, which is >= 4, so hi = 3. [0,3): mid 1 holds 3 < 4, so lo = 2. [2,3): mid 2 holds 3 < 4, so lo = 3. Now lo == hi and the loop stops: index 3 is the first reading >= 4. Output: [0,6) mid=3, [0,3) mid=1, [2,3) mid=2, answer 3, one per line.",
  },
  {
    id: "forge-lower-bound-trace-extremes", kind: "trace", region: "R8", tags: tag("lower-bound"),
    prompt: "Readings at the limits of the constraints. What is printed?",
    code: `${TIDE}
int main() {
    show(Solution().tideSpan({-1000000000, 0, 0, 1000000000}, {1000000000, -1000000000, 0, -999999999}));
}
`,
    explanation: "Values never enter the index arithmetic, so the extremes are harmless: 10^9 is at index 3, -10^9 at index 0, the 0s at 1 and 2. -999999999 lands between the first two readings: its lower bound is index 1, which holds 0, so it is absent. Output: 3,3 0,0 1,2 -1,-1.",
  },
  {
    id: "forge-answer-search-trace-basic", kind: "trace", region: "R8", tags: tag("answer-search"),
    prompt: "The same crates with 1, 2 and 5 days. What is printed?",
    code: `${FERRY}
int main() {
    const vector<int> crates = {7, 2, 5, 10, 8};
    cout << Solution().ferryLedger(crates, 1) << ' ' << Solution().ferryLedger(crates, 2) << ' ' << Solution().ferryLedger(crates, 5) << "\\n";
}
`,
    explanation: "One day means one crossing with everything, the total 32: the search's hi. Five days means one crate per crossing, so the answer is the heaviest crate, 10: the search's lo. Two days splits as [7,2,5] and [10,8], so 18. Output: 32 18 10.",
  },
  {
    id: "forge-answer-search-trace-every-day", kind: "trace", region: "R8", tags: tag("answer-search"),
    prompt: "Every day count from 1 to 5. What is printed?",
    code: `${FERRY}
int main() {
    const vector<int> crates = {7, 2, 5, 10, 8};
    for (int days = 1; days <= 5; ++days) cout << Solution().ferryLedger(crates, days) << (days == 5 ? "\\n" : " ");
}
`,
    explanation: "More days never needs a bigger ferry. 1 day: 32. 2 days: [7,2,5] [10,8] needs 18. 3 days: [7,2,5] [10] [8] needs 14. 4 days: [7,2] [5] [10] [8] needs 10, the heaviest crate, and 5 days cannot go lower. Output: 32 18 14 10 10.",
  },
  {
    id: "forge-answer-search-trace-overflow", kind: "trace", region: "R8", tags: tag("answer-search"),
    prompt: "Three crates of 10^9. What is printed?",
    code: `${FERRY}
int main() {
    const vector<int> crates(3, 1000000000);
    cout << Solution().ferryLedger(crates, 1) << ' ' << Solution().ferryLedger(crates, 2) << "\\n";
}
`,
    explanation: "One day needs all three on board: 3000000000, which is past INT_MAX (2147483647) and only works because accumulate starts from 0LL and lo, hi and mid are long long. Two days fit as two crates then one, so 2000000000. Output: 3000000000 2000000000.",
  },
  {
    id: "forge-answer-search-trace-check-table", kind: "trace", region: "R8", tags: tag("answer-search"),
    prompt: "This prints capacity:crossings for capacities 5 to 9, then the answer for 2 days. What is printed?",
    code: `${FERRY}
// The same greedy check as crossingsNeeded, made public so the table can be printed.
int crossings(const vector<int>& crates, long long capacity) {
    int count = 1;
    long long load = 0;
    for (const int w : crates) {
        if (load + w > capacity) {
            ++count;
            load = 0;
        }
        load += w;
    }
    return count;
}

int main() {
    const vector<int> crates = {4, 3, 2, 5, 1};
    for (long long cap = 5; cap <= 9; ++cap) cout << cap << ':' << crossings(crates, cap) << ' ';
    cout << "-> " << Solution().ferryLedger(crates, 2) << "\\n";
}
`,
    explanation: "Capacity 5: [4] [3,2] [5] [1] is 4 crossings. 6: [4] [3,2] [5,1] is 3. 7: [4,3] [2,5] [1] is 3. 8: [4,3] [2,5,1] is 2, and 9 is also 2. The crossing counts never go up as capacity grows, which is why the search is valid, and the first capacity with at most 2 is 8. Output: 5:4 6:3 7:3 8:2 9:2 -> 8.",
  },
  {
    id: "forge-answer-search-trace-probes", kind: "trace", region: "R8", tags: tag("answer-search"),
    prompt: "This copy of the search prints each probe and whether it fits in 2 days. What is printed?",
    code: `${FERRY}
// The same search as ferryLedger, printing each probe and its verdict.
long long tracedSearch(const vector<int>& crates, int days) {
    long long lo = *max_element(crates.begin(), crates.end());
    long long hi = accumulate(crates.begin(), crates.end(), 0LL);
    while (lo < hi) {
        const long long mid = lo + (hi - lo) / 2;
        int count = 1;
        long long load = 0;
        for (const int w : crates) {
            if (load + w > mid) {
                ++count;
                load = 0;
            }
            load += w;
        }
        const bool fits = count <= days;
        cout << mid << (fits ? " yes" : " no") << "\\n";
        if (fits) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int main() {
    const long long answer = tracedSearch({7, 2, 5, 10, 8}, 2);
    cout << "answer " << answer << "\\n";
}
`,
    explanation: "The window starts at [10, 32]. mid 21 fits ([7,2,5] [10,8]), so hi = 21. mid 15 needs 3 crossings, so lo = 16. mid 18 fits, so hi = 18. mid 17 needs 3, so lo = 18 and the window closes. Four probes instead of trying 23 capacities. Output: 21 yes, 15 no, 18 yes, 17 no, answer 18, one per line.",
  },
];
