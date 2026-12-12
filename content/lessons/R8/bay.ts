import type { Lesson } from "@/lib/lessons/types";

/** R8 Bisect Bay (CURRICULUM R8): binary search. Original wording. */
export const r8Lessons: Lesson[] = [
  {
    id: "r8-invariant-search", region: "R8", section: "R8",
    title: "Binary search: guard the invariant",
    summary: "Binary search is not 'look in the middle of a sorted array'. It is a search for the boundary of a yes/no question that flips once. Keep two indices with a promise about each (everything at or left of lo answers no, everything at or right of hi answers yes), shrink the gap between them, and the boundary is where they meet.",
    cardIds: ["r8-bs-signal", "r8-bs-mids-predict", "r8-bs-probes-trace", "r8-bs-bounds-predict", "r8-bs-invariant", "r8-bs-overflow", "r8-bs-stuck", "r8-bs-lower-cloze", "r8-bs-count-parsons", "r8-bs-iterator-error", "r8-bs-floor-trace", "r8-bs-span"],
    problemIds: ["safe-midpoint", "shelf-rank", "tide-span", "harbour-log"],
    pages: [
      {
        title: "Search for a boundary",
        blocks: [
          { kind: "text", text: "Ask a yes/no question about each index, for example 'is `a[i] >= target`?'. In a sorted array the answers are all no, then all yes: the question is monotone. Binary search finds the first yes. It needs nothing else, so it also works on things that are not arrays at all, such as 'can the ferry carry everything in d days?' for d = 1, 2, 3, ... (Ferry Ledger, later in this region)." },
          { kind: "text", text: "Keep two indices and a promise about each. `lo` is always a no and `hi` is always a yes. Start them outside the array, at -1 and n, as imaginary sentinels: no real index needs checking to make the promise true. While there is a real index strictly between them, test the middle one and move whichever end keeps its promise. When `hi - lo == 1` nothing is left in between, so `hi` is the first yes (or n, meaning 'no yes at all')." },
          { kind: "code", run: true, caption: "The sentinel template. The loop keeps 'lo is a no, hi is a yes' true at every step.", code: `#include <iostream>
#include <vector>

// Returns the first index i with a[i] >= target, or a.size() if there is none.
int firstAtLeast(const std::vector<int>& a, int target) {
    int lo = -1;                       // invariant: lo == -1 or a[lo] <  target
    int hi = static_cast<int>(a.size());  // invariant: hi == n  or a[hi] >= target
    while (hi - lo > 1) {
        int mid = lo + (hi - lo) / 2;  // strictly between lo and hi
        if (a[mid] >= target) hi = mid;  // mid is a yes: it can be the new hi
        else lo = mid;                   // mid is a no: it can be the new lo
    }
    return hi;
}

int main() {
    std::vector<int> a{3, 8, 8, 12, 20};
    for (int t : {1, 8, 9, 20, 25}) std::cout << firstAtLeast(a, t) << ' ';
    std::cout << '\\n';
}
` },
          { kind: "text", text: "Each step halves the gap, so the loop runs about log2(n + 1) times: 20 probes for a million elements, 31 for two billion. The proof of correctness is just the invariant. It holds at the start (the sentinels), every step keeps it, and when the loop stops the gap is 1, so `hi` is a yes whose left neighbour is a no. That is the boundary." },
          { kind: "pitfall", title: "The middle can overflow", text: "`(lo + hi) / 2` adds two indices first. With `int` indices near 2 * 10^9, or when you binary search over values instead of indices, the sum passes INT_MAX, which is undefined behaviour for signed integers and in practice turns negative. `lo + (hi - lo) / 2` never exceeds `hi`. C++20 also has `std::midpoint(lo, hi)` in `<numeric>`." },
          { kind: "interview", text: "Say the invariant out loud before you write the loop: 'lo is always too small, hi is always big enough, and I stop when they are neighbours'. It answers the questions interviewers probe hardest (why `<` and not `<=`, why `hi = mid` and not `mid - 1`) before they ask them." },
        ],
      },
      {
        title: "The half-open template: lower and upper bound",
        blocks: [
          { kind: "text", text: "The same idea is often written over the half-open range `[lo, hi)`: the answer is always somewhere in it, including the position n. Start at `lo = 0, hi = n` and loop while the range is non-empty (`lo < hi`). If `a[mid]` is too small, the answer is to its right, so `lo = mid + 1`. Otherwise mid itself may be the answer, so `hi = mid`. Because mid rounds down, `mid < hi` always holds, so the range shrinks every time and the loop cannot get stuck." },
          { kind: "text", text: "Changing a single comparison gives the two searches you need most. The lower bound is the first index with `a[i] >= x`. The upper bound is the first index with `a[i] > x`. All copies of x sit between them, so the count of x is `upper - lower`, and when x is present, `lower` is its first copy and `upper - 1` its last. That is Tide Span in two searches per query." },
          { kind: "code", run: true, caption: "Hand-written lower and upper bound, checked against the standard library.", code: `#include <algorithm>
#include <iostream>
#include <vector>

// First index in [0, n] with a[i] >= x. The answer always stays inside [lo, hi].
int lowerBound(const std::vector<int>& a, int x) {
    int lo = 0, hi = static_cast<int>(a.size());
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] < x) lo = mid + 1;  // mid and everything left of it are too small
        else hi = mid;                 // mid could be the answer: keep it
    }
    return lo;
}

// First index with a[i] > x: the same loop with <= in the test.
int upperBound(const std::vector<int>& a, int x) {
    int lo = 0, hi = static_cast<int>(a.size());
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] <= x) lo = mid + 1;
        else hi = mid;
    }
    return lo;
}

int main() {
    std::vector<int> a{2, 4, 4, 4, 7, 9};
    for (int x : {4, 5, 9, 10}) {
        int lo = lowerBound(a, x), up = upperBound(a, x);
        bool same = lo == std::lower_bound(a.begin(), a.end(), x) - a.begin() &&
                    up == std::upper_bound(a.begin(), a.end(), x) - a.begin();
        std::cout << x << ": [" << lo << ", " << up << ") count " << up - lo
                  << (same ? " ok" : " MISMATCH") << '\\n';
    }
}
` },
          { kind: "idiom", title: "Reach for the library first", text: "`std::lower_bound` and `std::upper_bound` (in `<algorithm>`) return iterators; subtract `v.begin()` to get an index. `std::equal_range` returns both at once. `std::partition_point(first, last, pred)` finds the first element where a monotone predicate becomes false, which is the general boundary search. On a `std::set` or `std::map`, call the member `s.lower_bound(x)`: the free function on set iterators is linear." },
          { kind: "pitfall", title: "Mixing the two templates", text: "Each template's lines only work together. `while (lo <= hi)` with `hi = mid` loops forever once `lo == hi`. A closed-range loop that sets `lo = mid` when `hi == lo + 1` keeps choosing the same mid forever, because mid rounds down to lo. Pick one template, know its invariant, and do not patch individual lines." },
        ],
      },
      {
        title: "Searching to the left, and verifying",
        blocks: [
          { kind: "text", text: "Many questions want the last element at or before something: 'which port was the ship at, at time t?' is 'the latest log entry with time <= t'. That is the element just before the upper bound. Find the first entry with time > t, step back one, and if you stepped off the front, there is no such entry. Harbour Log keeps one time-sorted vector per ship (times arrive increasing, so `push_back` keeps it sorted) and does exactly this per lookup." },
          { kind: "code", run: true, caption: "The latest entry at or before t: upper bound on the time, then one step back.", code: `#include <algorithm>
#include <iostream>
#include <string>
#include <utility>
#include <vector>

// entries are sorted by time (the first member).
std::string atTime(const std::vector<std::pair<int, std::string>>& entries, int t) {
    auto after = std::upper_bound(entries.begin(), entries.end(), t,
        [](int time, const std::pair<int, std::string>& e) { return time < e.first; });
    if (after == entries.begin()) return "-";  // every entry is later than t
    return std::prev(after)->second;
}

int main() {
    std::vector<std::pair<int, std::string>> gull{{3, "north"}, {8, "south"}, {15, "west"}};
    for (int t : {2, 3, 7, 8, 40}) std::cout << atTime(gull, t) << ' ';
    std::cout << '\\n';
}
` },
          { kind: "text", text: "Note the comparator's argument order. `upper_bound` calls it as `comp(value, element)` and finds the first element for which it is true; `lower_bound` calls `comp(element, value)` and finds the first for which it is false. Getting the order wrong usually still compiles and silently returns the wrong boundary." },
          { kind: "idiom", title: "Five inputs that break most binary searches", text: "Before you say you are done, run the loop in your head on: an empty array, one element, a target smaller than everything, a target larger than everything, and a run of duplicates. Those cover the sentinel ends, the off-by-one at the boundary, and the first vs last copy." },
          { kind: "pitfall", title: "Expanding from a hit", text: "Finding any copy with a plain binary search and then walking left and right to the ends of the run looks O(log n), but a run can be the whole array, so one query is O(n) and many queries are O(n * q). Two boundary searches stay O(log n) per query no matter how long the run is." },
          { kind: "interview", text: "Name the boundary you are looking for in words ('the first time greater than t, then one step back'), state the cost as O(log n) per query after an O(n) build, and walk one of the five breaking inputs before the interviewer asks. Verification is scored as its own signal in most loops." },
        ],
      },
    ],
  },
];
