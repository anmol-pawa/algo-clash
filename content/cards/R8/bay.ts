import type { Card } from "@/lib/cards/types";

/** R8 Bisect Bay cards. Predict, trace, parsons, cloze and compiler-error results are computed by g++ (content/cards/generated.json). */
export const r8Cards: Card[] = [
  // ---- Invariant-based binary search, the half-open template, lower/upper bound
  {
    id: "r8-bs-signal", kind: "mcq", region: "R8", tags: ["binary-search", "recognition"],
    prompt: "What does binary search actually need from the thing you search?",
    choices: ["A yes/no question whose answers are all no and then all yes (monotone), so one probe rules out half of what is left", "A sorted array of distinct integers", "Random access to a container of at least two elements", "A target value that is known to be present"],
    answer: 0,
    explanation: "Sorted arrays are just one source of a monotone question ('is a[i] >= x?'). Any question that flips once, such as 'can it be done with capacity c?', can be binary searched, and the target does not have to exist: the search returns the boundary either way.",
  },
  {
    id: "r8-bs-mids-predict", kind: "predict", region: "R8", tags: ["binary-search", "trace"],
    prompt: "The loop prints each index it probes. What does the program print?",
    code: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{1, 3, 5, 7, 9, 11, 13, 15};
    int target = 10;
    int lo = -1, hi = static_cast<int>(a.size());
    while (hi - lo > 1) {
        int mid = lo + (hi - lo) / 2;
        std::cout << mid << ' ';
        if (a[mid] >= target) hi = mid;
        else lo = mid;
    }
    std::cout << "-> " << hi << '\\n';
}
`,
    explanation: "lo = -1, hi = 8: mid 3 (7 < 10, lo = 3); mid 5 (11 >= 10, hi = 5); mid 4 (9 < 10, lo = 4). Now hi - lo = 1, so hi = 5 is the first index with a value of at least 10.",
  },
  {
    id: "r8-bs-probes-trace", kind: "trace", region: "R8", tags: ["binary-search", "complexity", "trace"],
    prompt: "How many probes does the loop make on a million elements? Type what the program prints.",
    code: `#include <iostream>

int main() {
    const int n = 1000000;
    int target = 777777;  // a[i] == i, so the first i with a[i] >= target is target
    int lo = -1, hi = n, probes = 0;
    while (hi - lo > 1) {
        int mid = lo + (hi - lo) / 2;
        ++probes;
        if (mid >= target) hi = mid;
        else lo = mid;
    }
    std::cout << hi << ' ' << probes << '\\n';
}
`,
    explanation: "The gap starts at n + 1 and roughly halves each probe, so the loop runs about log2(1000001), just under 20, rounded up. A linear scan would look at 777778 elements.",
  },
  {
    id: "r8-bs-bounds-predict", kind: "predict", region: "R8", tags: ["binary-search", "stl", "lower-bound"],
    prompt: "What does this program print?",
    code: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{1, 4, 4, 4, 6, 9};
    auto lo = std::lower_bound(v.begin(), v.end(), 4) - v.begin();
    auto up = std::upper_bound(v.begin(), v.end(), 4) - v.begin();
    auto gap = std::lower_bound(v.begin(), v.end(), 5) - v.begin();
    std::cout << lo << ' ' << up << ' ' << up - lo << ' ' << gap << '\\n';
}
`,
    explanation: "lower_bound(4) is the first 4 (index 1), upper_bound(4) is the first value above 4 (index 4), and their difference is how many 4s there are. 5 is absent, so lower_bound(5) is where it would be inserted: index 4, the same place as upper_bound(4).",
  },
  {
    id: "r8-bs-invariant", kind: "multi", region: "R8", tags: ["binary-search", "invariant"],
    prompt: "In the sentinel template (`lo = -1`, `hi = n`, loop while `hi - lo > 1`, looking for the first i with `a[i] >= x`), which statements are true? Select all that apply.",
    choices: ["`a[mid]` is never read with mid equal to -1 or n", "When the loop ends, `hi == n` means every element is smaller than x", "The loop needs a separate check for an empty array", "`hi = mid - 1` would also be correct, since mid is already known to be a yes"],
    answers: [0, 1],
    explanation: "mid is strictly between lo and hi, so it is always a real index, and for n = 0 the loop simply never runs and returns 0. If hi is still the sentinel n, no index was ever a yes. Setting hi = mid - 1 throws away mid, which may be the very boundary you are looking for.",
  },
  {
    id: "r8-bs-overflow", kind: "mcq", region: "R8", tags: ["binary-search", "overflow"],
    prompt: "You binary search over values with `int lo = 0, hi = 2000000000;`. Why is `int mid = (lo + hi) / 2;` a bug?",
    choices: ["`lo + hi` can exceed INT_MAX (about 2.147 * 10^9): signed overflow is undefined behaviour and in practice gives a negative mid", "Integer division rounds the wrong way for even sums", "mid can equal hi, so the loop never ends", "It is not a bug; the compiler widens the sum to long long"],
    answer: 0,
    explanation: "Once lo passes about 1.5 * 10^9, the sum no longer fits in an int. `lo + (hi - lo) / 2` never goes above hi, and C++20's `std::midpoint` does the same safely. Nothing widens an int + int sum automatically.",
  },
  {
    id: "r8-bs-stuck", kind: "mcq", region: "R8", tags: ["binary-search", "off-by-one", "debugging"],
    prompt: "`while (lo < hi) { int mid = lo + (hi - lo) / 2; if (ok(mid)) lo = mid; else hi = mid - 1; } return lo;` looks for the last index where `ok` is true. When does it fail?",
    choices: ["As soon as `hi == lo + 1` and `ok(lo)` is true: mid rounds down to lo, `lo = mid` changes nothing, and the loop never ends", "Only when the range is empty", "Only when `ok` is never true", "It never fails; rounding down always shrinks the range"],
    answer: 0,
    explanation: "Searching for the last yes with `lo = mid` needs mid to round up: `mid = lo + (hi - lo + 1) / 2`. Better, flip the question to 'first no' and use the standard template, then subtract one.",
  },
  {
    id: "r8-bs-lower-cloze", kind: "cloze", region: "R8", tags: ["binary-search", "lower-bound", "cloze"],
    prompt: "Fill the blanks so `lowerBound` returns the first index with `a[i] >= x` (half-open template) and the program prints `0 2 5`.",
    template: `#include <iostream>
#include <vector>

int lowerBound(const std::vector<int>& a, int x) {
    int lo = 0, hi = static_cast<int>(a.size());
    while (lo ___ hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < x) lo = ___;
        else hi = ___;
    }
    return lo;
}

int main() {
    std::vector<int> a{2, 5, 7, 7, 10};
    std::cout << lowerBound(a, 1) << ' ' << lowerBound(a, 7) << ' ' << lowerBound(a, 11) << '\\n';
}
`,
    blanks: [["<", "!="], ["mid + 1", "mid+1", "1 + mid"], ["mid"]],
    explanation: "The answer always lies in [lo, hi], so the loop runs while that range has more than one candidate (lo < hi). A too-small mid is excluded (mid + 1); a big-enough mid may be the answer, so it is kept (hi = mid).",
  },
  {
    id: "r8-bs-count-parsons", kind: "parsons", region: "R8", tags: ["binary-search", "stl", "parsons"],
    prompt: "Order the lines so the program counts the 7s in the sorted vector with two boundary searches and prints 3.",
    lines: [
      "#include <algorithm>",
      "#include <iostream>",
      "#include <vector>",
      "int main() {",
      "    std::vector<int> v{1, 7, 7, 7, 8, 12};",
      "    auto first = std::lower_bound(v.begin(), v.end(), 7);",
      "    auto last = std::upper_bound(first, v.end(), 7);",
      "    std::cout << (last - first) << '\\n';",
      "}",
    ],
    explanation: "lower_bound finds the first 7 and upper_bound the first value after the run. The upper search can start at `first`, because the run cannot begin before it. The difference of the two iterators is the run's length.",
  },
  {
    id: "r8-bs-iterator-error", kind: "compilerError", region: "R8", tags: ["binary-search", "stl", "iterators", "compiler-errors"],
    prompt: "This code does not compile. What is the cause?",
    code: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{3, 6, 9, 12};
    int index = std::lower_bound(v.begin(), v.end(), 9);
    std::cout << index << '\\n';
}
`,
    choices: ["`std::lower_bound` returns an iterator, not an index; write `std::lower_bound(...) - v.begin()`", "`std::lower_bound` needs a comparator argument", "`std::lower_bound` only works on `std::set`", "The vector must be passed by pointer"],
    answer: 0,
    explanation: "The standard search algorithms return iterators so that they work on any container. Subtracting `v.begin()` from a vector iterator gives its position (a `std::ptrdiff_t`). If nothing is big enough, the iterator is `v.end()` and the index is `v.size()`.",
  },
  {
    id: "r8-bs-floor-trace", kind: "trace", region: "R8", tags: ["binary-search", "upper-bound", "trace"],
    prompt: "`lastAtMost` returns the largest value that is not above t, or -1. Type what the program prints.",
    code: `#include <algorithm>
#include <iostream>
#include <vector>

int lastAtMost(const std::vector<int>& times, int t) {
    auto it = std::upper_bound(times.begin(), times.end(), t);
    if (it == times.begin()) return -1;
    return *std::prev(it);
}

int main() {
    std::vector<int> times{4, 9, 9, 16, 30};
    std::cout << lastAtMost(times, 3) << ' ' << lastAtMost(times, 9) << ' '
              << lastAtMost(times, 15) << ' ' << lastAtMost(times, 99) << '\\n';
}
`,
    explanation: "upper_bound(t) is the first value greater than t, so the element just before it is the last one at most t. For t = 3 there is no such element (upper_bound is the very first position). This is Harbour Log's lookup on one ship's times.",
  },
  {
    id: "r8-bs-span", kind: "mcq", region: "R8", tags: ["binary-search", "complexity", "tide-span"],
    prompt: "Tide Span: for each of q queries h, return the first and last index of h in a sorted log of n readings. A friend finds any copy of h with a binary search, then walks left and right to the ends of the run. What is the worst case, and the fix?",
    choices: ["O(n * q), because one value can fill the whole log; use lower_bound(h) and upper_bound(h) - 1 for O(log n) per query", "O(q log n), the walk is free because the run is contiguous", "O(n log n) once, then O(1) per query", "O(n + q), because each element is walked over at most once in total"],
    answer: 0,
    explanation: "Runs can be as long as the log, and every query can ask about the same long run, so the walking is paid again each time. Two boundary searches cost O(log n) whatever the run length, for O(q log n) in total.",
  },
  // ---- Binary search on the answer: monotone checks, min-max and max-min, counting below a value
  {
    id: "r8-ans-signal", kind: "mcq", region: "R8", tags: ["binary-search", "answer-search", "recognition"],
    prompt: "A problem asks for the smallest daily budget that finishes a list of jobs, in order, within d days. Checking one budget takes a single O(n) pass. Which approach fits?",
    choices: ["Binary search on the budget: a bigger budget never needs more days, so 'does budget b finish in time?' flips from no to yes once", "Sort the jobs and take the d-th largest", "Dynamic programming over (job, day) pairs, O(n * d)", "Try every budget from the largest job upward until one works"],
    answer: 0,
    explanation: "'Smallest value that works' plus a cheap, monotone check is the signal for binary search on the answer: O(n log S) with S the total work. Sorting breaks the required order, the DP is far slower for large d, and the linear scan over budgets can take S checks.",
  },
  {
    id: "r8-ans-table-predict", kind: "predict", region: "R8", tags: ["binary-search", "answer-search", "greedy", "trace"],
    prompt: "The greedy check from Ferry Ledger, run for capacities 15 to 19 with two days. What does the program print?",
    code: `#include <iostream>
#include <vector>

bool canShip(const std::vector<int>& crates, int days, long long capacity) {
    int used = 1;
    long long load = 0;
    for (const auto& w : crates) {
        if (w > capacity) return false;
        if (load + w > capacity) { ++used; load = 0; }
        load += w;
    }
    return used <= days;
}

int main() {
    std::vector<int> crates{7, 2, 5, 10, 8};
    for (long long c = 15; c <= 19; ++c) std::cout << (canShip(crates, 2, c) ? 'Y' : 'n');
    std::cout << '\\n';
}
`,
    explanation: "At 15, 16 and 17 the greedy loads [7, 2, 5], then 10, then 8 needs a third crossing. At 18 it loads [7, 2, 5] and [10, 8]. Once a capacity works, every larger one does too, so the answer (18) is the first Y.",
  },
  {
    id: "r8-ans-ceil-trace", kind: "trace", region: "R8", tags: ["binary-search", "answer-search", "integer-math", "trace"],
    prompt: "Lantern Oil's check: hours needed to fill every lantern at each pour rate. Type what the program prints.",
    code: `#include <iostream>
#include <vector>

long long hoursNeeded(const std::vector<int>& lanterns, int rate) {
    long long hours = 0;
    for (const auto& oil : lanterns) hours += (oil + rate - 1) / rate;  // round up
    return hours;
}

int main() {
    std::vector<int> lanterns{3, 6, 7, 11};
    for (int rate : {1, 3, 4, 11}) std::cout << hoursNeeded(lanterns, rate) << ' ';
    std::cout << '\\n';
}
`,
    explanation: "Each lantern takes ceil(oil / rate) whole hours. Rate 3: 1 + 2 + 3 + 4 = 10. Rate 4: 1 + 2 + 2 + 3 = 8. At the largest lantern (11) every lantern takes one hour, so the total is the lantern count. With 8 hours available, 4 is the slowest rate that works.",
  },
  {
    id: "r8-ans-bounds", kind: "mcq", region: "R8", tags: ["binary-search", "answer-search", "bounds"],
    prompt: "Lantern Oil: n lanterns, at least n hours available. Which search range is guaranteed to contain the slowest pour rate that works, while staying small?",
    choices: ["lo = 1, hi = the largest lantern: at that rate every lantern takes exactly one hour, and hours >= n", "lo = 0, hi = the total oil", "lo = the smallest lantern, hi = the largest lantern", "lo = 1, hi = hours"],
    answer: 0,
    explanation: "Any rate above the largest lantern still needs n hours, the same as the largest lantern itself, and since hours >= n that rate always works. The smallest lantern is not a valid lower bound: with plenty of hours the answer can be far below it. The hours are not a valid upper bound either: one lantern of 10^9 oil with 2 hours needs rate 5 * 10^8. Rate 0 would divide by zero.",
  },
  {
    id: "r8-ans-hours-overflow", kind: "mcq", region: "R8", tags: ["binary-search", "answer-search", "overflow"],
    prompt: "A Lantern Oil solution keeps `int hours = 0;` and adds each lantern's hours. With 10^5 lanterns of 10^9 oil each, what goes wrong when the search probes rate 1?",
    choices: ["The true total is 10^14, which overflows int (undefined behaviour); the wrapped value can be small, so the check says rate 1 is fast enough", "Nothing: the search never probes rate 1", "Division by zero", "The loop runs 10^14 times and times out"],
    answer: 0,
    explanation: "The first probes are near the middle of the range, but later probes can reach small rates, where each lantern needs up to 10^9 hours. Keep the total in `long long`, or stop adding as soon as it passes the available hours.",
  },
  {
    id: "r8-ans-monotone", kind: "multi", region: "R8", tags: ["binary-search", "answer-search", "monotonicity"],
    prompt: "Which of these yes/no checks are monotone in the searched value (they flip only once), so binary search on that value is valid? Select all that apply.",
    choices: ["'Can every crate cross in at most d trips with capacity c?' as c grows", "'Can b buoys be placed on these moorings with every pair at least g apart?' as g grows", "'Do exactly k pairs have a gap of exactly d?' as d grows", "'Are at least k grid levels at most v?' as v grows", "'Is the sum of the first m values of an array with negative numbers above T?' as m grows"],
    answers: [0, 1, 3],
    explanation: "More capacity never hurts, a bigger gap never helps, and the count of levels at most v never decreases, so those three flip once (the buoy check flips from yes to no). 'Exactly k pairs at exactly d' can be true for scattered d values, and a prefix sum with negative numbers can rise and fall.",
  },
  {
    id: "r8-ans-maxmin-cloze", kind: "cloze", region: "R8", tags: ["binary-search", "answer-search", "max-min", "cloze"],
    prompt: "Buoy Spacing wants the last gap that still fits. `lo` always fits and `hi` never does. Fill the blanks so the program prints `3 999999999`.",
    template: `#include <algorithm>
#include <iostream>
#include <vector>

bool fits(const std::vector<int>& sorted, int buoys, int gap) {
    int placed = 1, last = sorted[0];
    for (size_t i = 1; i < sorted.size(); ++i)
        if (sorted[i] - last >= gap) { ++placed; last = sorted[i]; }
    return placed >= buoys;
}

int largestMinGap(std::vector<int> moorings, int buoys) {
    std::sort(moorings.begin(), moorings.end());
    int lo = 0, hi = moorings.back() - moorings.front() + 1;
    while (___) {
        int mid = lo + (hi - lo) / 2;
        if (fits(moorings, buoys, mid)) ___ = mid;
        else ___ = mid;
    }
    return lo;
}

int main() {
    std::cout << largestMinGap({1, 2, 3, 4, 7}, 3) << ' '
              << largestMinGap({5, 4, 3, 2, 1, 1000000000}, 2) << '\\n';
}
`,
    blanks: [["hi - lo > 1", "hi-lo>1", "lo + 1 < hi", "lo + 1 != hi"], ["lo"], ["hi"]],
    explanation: "With 'lo fits, hi does not', the loop runs while something is strictly between them. A gap that fits becomes the new lo (look for bigger), a gap that does not becomes the new hi. When they are neighbours, lo is the largest gap that fits.",
  },
  {
    id: "r8-ans-check-parsons", kind: "parsons", region: "R8", tags: ["binary-search", "answer-search", "parsons"],
    prompt: "Order the lines so the program finds the slowest pour rate that fills every lantern within 8 hours, and prints 4.",
    lines: [
      "#include <algorithm>",
      "#include <iostream>",
      "#include <vector>",
      "int main() {",
      "    std::vector<int> lanterns{3, 6, 7, 11};",
      "    long long limit = 8;",
      "    int lo = 1, hi = *std::max_element(lanterns.begin(), lanterns.end());",
      "    while (lo < hi) {",
      "        int mid = lo + (hi - lo) / 2;",
      "        long long hours = 0;",
      "        for (const auto& oil : lanterns) hours += (oil + mid - 1) / mid;",
      "        if (hours <= limit) hi = mid;",
      "        else lo = mid + 1;",
      "    }",
      "    std::cout << lo << '\\n';",
      "}",
    ],
    explanation: "The range [1, largest lantern] always holds the answer. Each probe computes the hours at rate mid; if they fit, mid may be the answer (hi = mid), otherwise every slower rate fails too (lo = mid + 1).",
  },
  {
    id: "r8-ans-count-trace", kind: "trace", region: "R8", tags: ["binary-search", "answer-search", "counting", "matrix", "trace"],
    prompt: "`countAtMost` walks a staircase through a grid sorted by rows and columns. Type what the program prints.",
    code: `#include <iostream>
#include <vector>

// How many levels are <= v? Rows and columns are non-decreasing.
long long countAtMost(const std::vector<std::vector<int>>& g, int v) {
    int n = static_cast<int>(g.size()), row = n - 1;
    long long count = 0;
    for (int col = 0; col < n; ++col) {
        while (row >= 0 && g[row][col] > v) --row;
        count += row + 1;
    }
    return count;
}

int main() {
    std::vector<std::vector<int>> g{{1, 4, 9}, {3, 8, 10}, {5, 11, 15}};
    for (int v : {0, 4, 8, 15}) std::cout << countAtMost(g, v) << ' ';
    int lo = 1, hi = 15;                  // smallest v with at least 5 levels <= v
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (countAtMost(g, mid) >= 5) hi = mid;
        else lo = mid + 1;
    }
    std::cout << "| " << lo << '\\n';
}
`,
    explanation: "Levels at most 4 are 1, 3, 4; at most 8 add 5 and 8. The search returns the smallest v whose count reaches 5, which is 8: the 5th smallest level. The row pointer only moves up, so each count is O(n).",
  },
  {
    id: "r8-ans-in-grid", kind: "mcq", region: "R8", tags: ["binary-search", "answer-search", "k-th-smallest"],
    prompt: "Grid Rank searches every integer v in [min, max] for the smallest v with countAtMost(v) >= k. Most integers are not grid levels. Why is the result always a real level?",
    choices: ["If v were not a level, countAtMost(v - 1) would equal countAtMost(v), so v - 1 would also pass and v would not be the smallest", "Because the search only probes values that appear on the diagonal", "It is not; the code must snap the result to the nearest level afterwards", "Because the grid's rows are sorted, every integer between min and max is a level"],
    answer: 0,
    explanation: "The count only changes at values that are in the grid. The smallest passing v is where the count first reaches k, so it is exactly where some level sits. No snapping step is needed.",
  },
  {
    id: "r8-ans-max-error", kind: "compilerError", region: "R8", tags: ["binary-search", "answer-search", "types", "compiler-errors"],
    prompt: "This search setup does not compile. What is the cause?",
    code: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> crates{3, 1, 4, 1, 5};
    int heaviest = 0;
    long long total = 0;
    for (const auto& w : crates) { heaviest = std::max(heaviest, w); total += w; }
    long long lo = std::max(heaviest, total / 5);
    std::cout << lo << ' ' << total << '\\n';
}
`,
    choices: ["`std::max` takes two arguments of the same type; `int` and `long long` do not deduce one T. Write `std::max<long long>(heaviest, total / 5)`", "`std::max` cannot be called inside a loop", "`total / 5` is a double", "`const auto&` cannot bind to an `int` in the vector"],
    answer: 0,
    explanation: "`std::max(const T&, const T&)` deduces T from both arguments, and int vs long long is a conflict, so no overload matches. Mixing int bounds with long long totals is common in answer searches; give the template argument explicitly or make both values `long long`.",
  },
  {
    id: "r8-ans-gap-cost", kind: "mcq", region: "R8", tags: ["binary-search", "answer-search", "complexity", "gap-rank"],
    prompt: "Gap Rank: n = 10^5 marks with values up to 10^6, return the k-th smallest gap over all pairs. What does the value search cost, and why not list the pairs?",
    choices: ["O(n log n + n log W) with W the value range: about 20 window counts of O(n) each. Listing all pairs is about 5 * 10^9 gaps, too slow and too much memory", "O(n^2), the same as listing the pairs", "O(k log n) with a heap, which is always faster", "O(n log n): the sort alone gives the answer"],
    answer: 0,
    explanation: "Sorting costs O(n log n), then each probe of the gap search counts pairs within d with a sliding window in O(n), and log2(10^6) is about 20 probes. The heap approach costs O(k log n) and k can be about 5 * 10^9.",
  },
  // ---- Shaped search: rotated arrays, peaks, grids, two-array cuts, real values
  {
    id: "r8-shp-signal", kind: "mcq", region: "R8", tags: ["binary-search", "rotated-array", "recognition"],
    prompt: "A strictly increasing array was cut once and its two parts swapped. You must answer many lookups. Which plan gives O(log n) per lookup?",
    choices: ["Find the rotation point once with a binary search, then run a lower bound inside the one sorted run that could hold the value", "Call `std::lower_bound` on the whole array: the rotation keeps most of it sorted", "Scan linearly per lookup: binary search needs a fully sorted array", "Call `std::rotate` to undo the cut before every lookup"],
    answer: 0,
    explanation: "The array is two sorted runs, and the first run's values are all bigger than the second's. One O(log n) search finds where the second run starts; after that each lookup is a plain lower bound in one run. A lower bound over the whole array is not valid because the array is not sorted, and rotating or scanning is O(n) per lookup.",
  },
  {
    id: "r8-shp-pivot-predict", kind: "predict", region: "R8", tags: ["binary-search", "rotated-array", "trace"],
    prompt: "`rotationPoint` returns the index of the smallest value. What does the program print?",
    code: `#include <iostream>
#include <vector>

int rotationPoint(const std::vector<int>& a) {
    int lo = 0, hi = static_cast<int>(a.size()) - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] > a[hi]) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main() {
    for (const auto& a : std::vector<std::vector<int>>{{4, 5, 6, 7, 0, 1, 2}, {1, 2, 3}, {2, 1}, {7}, {3, 4, 5, 1, 2}})
        std::cout << rotationPoint(a) << ' ';
    std::cout << '\\n';
}
`,
    explanation: "Each result is where the second sorted run starts: index 4 for the 0, index 0 when nothing was rotated, index 1 for `{2, 1}`, 0 for a single value, and index 3 for the 1. A mid bigger than a[hi] is in the first run, so the drop is to its right.",
  },
  {
    id: "r8-shp-compare-hi", kind: "mcq", region: "R8", tags: ["binary-search", "rotated-array", "verification"],
    prompt: "A teammate rewrites the rotation-point loop to compare with the left end: `if (a[mid] >= a[lo]) lo = mid + 1; else hi = mid;`. Which input makes it return the wrong index?",
    choices: ["`[1, 2, 3, 4, 5]`: nothing is rotated, every mid passes `a[mid] >= a[lo]`, and lo walks to the last index (the maximum)", "`[4, 5, 1, 2, 3]`", "`[2, 1]`", "None: comparing with a[lo] and with a[hi] are equivalent"],
    answer: 0,
    explanation: "On the unrotated array the left-end test is true everywhere, so it cannot tell 'the drop is to the right' from 'there is no drop' and returns 4. On both rotated inputs it happens to land on the minimum. The last element always belongs to the second run, which is why the reference compares with a[hi].",
  },
  {
    id: "r8-shp-dups", kind: "mcq", region: "R8", tags: ["binary-search", "rotated-array", "duplicates", "complexity"],
    prompt: "Turned Charts promises distinct values. If repeats were allowed, as in `[1, 1, 1, 0, 1]`, what happens to the rotation-point search?",
    choices: ["When `a[mid] == a[hi]` the test cannot tell which side holds the drop; the safe move is `--hi`, which makes the worst case O(n)", "Nothing: the same loop still returns the minimum in O(log n)", "The loop never ends", "Switch to `upper_bound` and it stays O(log n)"],
    answer: 0,
    explanation: "The unchanged loop returns 0 on `[1, 1, 1, 0, 1]` (it moves hi left past the 0), and `[1, 0, 1, 1, 1]` has the same mid and hi values with the drop on the other side. Dropping only hi keeps the minimum inside the range, because a[hi] has a copy at mid, but an array of equal values with one dip forces about n steps.",
  },
  {
    id: "r8-shp-peak-trace", kind: "trace", region: "R8", tags: ["binary-search", "peak", "trace"],
    prompt: "The crest search prints every index it probes. Type what the program prints.",
    code: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> w{1, 3, 7, 12, 15, 11, 6, 2, 0};
    int lo = 0, hi = static_cast<int>(w.size()) - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        std::cout << mid << ' ';
        if (w[mid] < w[mid + 1]) lo = mid + 1;
        else hi = mid;
    }
    std::cout << "-> " << lo << '\\n';
}
`,
    explanation: "Index 4 (15) is above its right neighbour, so the crest is at or left of it. Index 2 (7) and then index 3 (12) are still climbing, so lo moves past them and meets hi at 4.",
  },
  {
    id: "r8-shp-peak-facts", kind: "multi", region: "R8", tags: ["binary-search", "peak"],
    prompt: "The slope test `if (a[mid] < a[mid + 1]) lo = mid + 1; else hi = mid;` runs while `lo < hi`, starting at 0 and n - 1. Which statements are true? Select all that apply.",
    choices: ["`mid + 1` is always a valid index inside the loop, because mid rounds down and mid < hi", "On any array with no two equal neighbours it returns a local peak, if values outside the array count as minus infinity", "On any array it returns the index of the global maximum", "It only terminates if the array rises once and then falls once", "On a strict rise followed by a strict fall it returns the crest"],
    answers: [0, 1, 4],
    explanation: "Moving towards the larger neighbour keeps a peak inside [lo, hi], so the search always ends on a local peak. On a single mountain the only local peak is the crest. On `[1, 9, 2, 3, 4, 5, 0]` it climbs right from the middle and returns index 5 (value 5), not the 9, so it does not promise the global maximum. The range shrinks every step, so it always terminates.",
  },
  {
    id: "r8-shp-flat-trace", kind: "trace", region: "R8", tags: ["binary-search", "matrix", "trace"],
    prompt: "Chart Grid's lower bound over a 3 x 4 grid read row by row. The program prints each probed cell as row,col. Type what it prints.",
    code: `#include <iostream>
#include <vector>

int main() {
    std::vector<std::vector<int>> g{{1, 3, 5, 7}, {10, 11, 16, 20}, {23, 30, 34, 60}};
    const int cols = 4;
    int lo = 0, hi = 12, x = 23;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        std::cout << mid / cols << ',' << mid % cols << ' ';
        if (g[mid / cols][mid % cols] < x) lo = mid + 1;
        else hi = mid;
    }
    std::cout << "-> " << lo / cols << ',' << lo % cols << '\\n';
}
`,
    explanation: "Flat index k is row k / 4, column k % 4. The probes are k = 6 (16, too small), 9 (30), 8 (23, which may be the answer) and 7 (20, too small), so lo stops at 8: row 2, column 0.",
  },
  {
    id: "r8-shp-staircase", kind: "mcq", region: "R8", tags: ["binary-search", "matrix", "recognition"],
    prompt: "Grid Rank's grid has sorted rows and sorted columns, but a row can start below the previous row's end. Why can't you search it as one flat sorted list, as in Chart Grid?",
    choices: ["Read row by row it is not sorted (`[[1, 4], [2, 5]]` reads 1, 4, 2, 5), so a flat search can discard the half that holds the value. Walk the staircase from the top-right corner in O(m + n), or binary search each row in O(m log n)", "It can: only the index arithmetic changes", "Flattening only works on square grids", "Its values may repeat, and binary search needs distinct values"],
    answer: 0,
    explanation: "The flat trick needs the whole grid to be one sorted sequence, which Chart Grid guarantees (each row starts above the previous row's end). With rows and columns sorted separately, use the staircase: from the top-right, a value too big rules out its column and a value too small rules out its row. Duplicates are fine for lower-bound searches.",
  },
  {
    id: "r8-shp-cut-cloze", kind: "cloze", region: "R8", tags: ["binary-search", "two-arrays", "median", "cloze"],
    prompt: "Twin Tides' cut search over the shorter list a: i values from a and the rest of the left half from b. Fill the blanks so the program prints `4 3.5 -0.5`.",
    template: `#include <algorithm>
#include <climits>
#include <iostream>
#include <vector>

double median(const std::vector<int>& a, const std::vector<int>& b) {
    if (a.size() > b.size()) return median(b, a);
    const int m = static_cast<int>(a.size()), n = static_cast<int>(b.size());
    const int leftSize = (m + n + 1) / 2;
    int lo = 0, hi = m;
    while (lo <= hi) {
        int i = lo + (hi - lo) / 2, j = ___;
        int aLeft = i > 0 ? a[i - 1] : INT_MIN, aRight = i < m ? a[i] : INT_MAX;
        int bLeft = j > 0 ? b[j - 1] : INT_MIN, bRight = j < n ? b[j] : INT_MAX;
        if (aLeft > bRight) ___;
        else if (bLeft > aRight) ___;
        else {
            int leftMax = std::max(aLeft, bLeft);
            if ((m + n) % 2 == 1) return leftMax;
            return (static_cast<double>(leftMax) + std::min(aRight, bRight)) / 2.0;
        }
    }
    return 0.0;
}

int main() {
    std::cout << median({1, 3, 8}, {2, 4, 9, 10}) << ' ' << median({1, 3, 8}, {2, 4, 9}) << ' '
              << median({-4, -1, 6}, {0}) << '\\n';
}
`,
    blanks: [["leftSize - i", "(m + n + 1) / 2 - i"], ["hi = i - 1", "hi=i-1"], ["lo = i + 1", "lo=i+1"]],
    explanation: "Choosing i fixes j, because the left half always has leftSize values. If a's last left value is bigger than b's first right value, the cut took too many from a, so i must shrink; if b's last left value is bigger than a's first right value, it took too few. When both checks pass, the median comes from the values next to the cut.",
  },
  {
    id: "r8-shp-real-parsons", kind: "parsons", region: "R8", tags: ["binary-search", "real-valued", "parsons"],
    prompt: "Order the lines so the program finds the square root of 2 with a fixed number of halvings and prints `1.414214`.",
    lines: [
      "#include <iomanip>",
      "#include <iostream>",
      "int main() {",
      "    double c = 2.0, lo = 0.0, hi = 2.0;",
      "    for (int step = 0; step < 100; ++step) {",
      "        double mid = lo + (hi - lo) / 2;",
      "        if (mid * mid < c) lo = mid;",
      "        else hi = mid;",
      "    }",
      "    std::cout << std::fixed << std::setprecision(6) << hi << '\\n';",
      "}",
    ],
    explanation: "Over real numbers there is no 'mid + 1', so both ends move to mid. The invariant is lo * lo < c <= hi * hi, and 100 halvings shrink the range [0, 2] to neighbouring doubles, so the loop needs no epsilon test.",
  },
  {
    id: "r8-shp-eps-loop", kind: "mcq", region: "R8", tags: ["binary-search", "real-valued", "floating-point"],
    prompt: "`double lo = 0, hi = 2e9; while (hi - lo > 1e-9) { double mid = (lo + hi) / 2; if (ok(mid)) hi = mid; else lo = mid; }` hangs when the answer is near 10^9. Why?",
    choices: ["Neighbouring doubles near 10^9 are about 1.2 * 10^-7 apart, so hi - lo can never drop below 1e-9: mid rounds to lo or hi and the loop stops making progress. Run a fixed number of halvings (about 100) instead", "`(lo + hi) / 2` overflows a double near 2 * 10^9", "`1e-9` is rounded to zero, so the condition is always true", "`ok(mid)` is evaluated in integer arithmetic"],
    answer: 0,
    explanation: "A double has 53 significant bits, so its spacing grows with its size: near 10^9 it is 2^-23. Once lo and hi are neighbours their gap is that spacing, which is bigger than 1e-9, and the midpoint equals one of them. Doubles go up to about 1.8 * 10^308, so 4 * 10^9 does not overflow.",
  },
  {
    id: "r8-shp-greater-error", kind: "compilerError", region: "R8", tags: ["binary-search", "stl", "comparators", "compiler-errors"],
    prompt: "This search on a falling slope does not compile. What is the cause?",
    code: `#include <algorithm>
#include <functional>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> falling{9, 7, 4, 4, 1};
    auto it = std::lower_bound(falling.begin(), falling.end(), 4, std::greater<int>);
    std::cout << it - falling.begin() << '\\n';
}
`,
    choices: ["`std::greater<int>` names a type, but the fourth argument must be an object: write `std::greater<int>()` or `std::greater<>{}`", "`lower_bound` cannot search a decreasing range", "`<functional>` does not declare `std::greater`", "`it - falling.begin()` cannot be printed"],
    answer: 0,
    explanation: "The comparator is passed by value, so it needs an instance. With `std::greater<int>()` the code compiles and prints 2: on a decreasing range, `lower_bound` with `greater` returns the first element that is not greater than 4, which is Crest Finder's falling-slope search.",
  },
];
