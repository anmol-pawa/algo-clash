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
];
