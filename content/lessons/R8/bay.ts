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
  {
    id: "r8-answer-search", region: "R8", section: "R8",
    title: "Binary search on the answer",
    summary: "When a problem asks for the smallest value that works (or the largest), stop searching an array and search the answer itself. Write a yes/no check for one candidate answer, prove the check flips only once as the candidate grows, pick a range that surely contains the answer, and binary search it. The cost is the check's cost times log of the range.",
    cardIds: ["r8-ans-signal", "r8-ans-table-predict", "r8-ans-ceil-trace", "r8-ans-bounds", "r8-ans-hours-overflow", "r8-ans-monotone", "r8-ans-maxmin-cloze", "r8-ans-check-parsons", "r8-ans-count-trace", "r8-ans-in-grid", "r8-ans-max-error", "r8-ans-gap-cost"],
    problemIds: ["ferry-ledger", "lantern-oil", "buoy-spacing", "convoy-split", "grid-rank", "gap-rank"],
    pages: [
      {
        title: "Search the answer, not the array",
        blocks: [
          { kind: "text", text: "Ferry Ledger asks for the smallest ferry capacity that carries every crate, in order, within `days` crossings. There is no sorted array in sight. But turn the question around: given one capacity c, can the ferry do it? That check is easy, a single greedy pass: load crates until the next one would not fit, then sail. And it is monotone: if capacity c works, every bigger capacity works too. So the answers to 'does c work?' for c = 1, 2, 3, ... are all no, then all yes, and the boundary is the answer." },
          { kind: "text", text: "Every 'binary search on the answer' solution has the same four parts. (1) A check `feasible(c)`. (2) A proof that it is monotone, usually one sentence ('more capacity never needs more crossings'). (3) A range `[lo, hi]` that surely contains the answer. (4) The boundary search from the previous lesson, run over candidate answers instead of indices." },
          { kind: "code", run: true, caption: "Ferry Ledger: a greedy check, and the boundary search over capacities. The table shows the check flipping once.", code: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <vector>

// Can a ferry of this capacity carry every crate, in order, within days crossings?
bool canShip(const std::vector<int>& crates, int days, long long capacity) {
    int used = 1;
    long long load = 0;
    for (const auto& w : crates) {
        if (w > capacity) return false;          // this crate never fits
        if (load + w > capacity) { ++used; load = 0; }
        load += w;
    }
    return used <= days;
}

long long smallestCapacity(const std::vector<int>& crates, int days) {
    // lo: the heaviest crate (nothing smaller can work).
    // hi: the total weight (one crossing carries everything).
    long long lo = *std::max_element(crates.begin(), crates.end());
    long long hi = std::accumulate(crates.begin(), crates.end(), 0LL);
    while (lo < hi) {                            // the answer is always in [lo, hi]
        long long mid = lo + (hi - lo) / 2;
        if (canShip(crates, days, mid)) hi = mid;  // mid works: it may be the answer
        else lo = mid + 1;                         // mid fails: so does everything below
    }
    return lo;
}

int main() {
    std::vector<int> crates{3, 1, 4, 1, 5, 9, 2, 6};
    for (long long c = 11; c <= 16; ++c) std::cout << c << (canShip(crates, 3, c) ? " yes  " : " no   ");
    std::cout << '\\n' << smallestCapacity(crates, 3) << ' '
              << smallestCapacity({1000000000, 1000000000}, 1) << '\\n';
}
` },
          { kind: "text", text: "The check is O(n) and the range has at most S = sum of weights values, so the whole search is O(n log S): with 10^5 crates of up to 10^9, S is up to 10^14 and the search makes at most 47 checks. Trying every capacity from the heaviest crate upward is the trap: it is correct, but it can make 10^14 checks." },
          { kind: "pitfall", title: "Sums and counts outgrow int", text: "The total weight in Ferry Ledger reaches 10^14, so `hi`, `mid`, the running load and the accumulate seed (`0LL`, not `0`) must all be `long long`. In Lantern Oil the hours a slow rate needs can be 10^5 lanterns * 10^9 hours each, again far past INT_MAX. Signed overflow is undefined behaviour, and in practice a wrapped total makes the check say yes to a rate that is far too slow." },
          { kind: "idiom", title: "Round up without floating point", text: "Lantern Oil's check needs ceil(oil / rate) hours per lantern. For positive integers write `(oil + rate - 1) / rate`, or `oil / rate + (oil % rate != 0)`. `std::ceil(double(oil) / rate)` works for small values but goes through floating point, which is slower and loses exactness past 2^53." },
        ],
      },
      {
        title: "Minimise the maximum, maximise the minimum",
        blocks: [
          { kind: "text", text: "Two phrasings give the game away. 'Minimise the largest X' (the heaviest crossing, the slowest pour rate, the heaviest convoy group) means the check gets easier as the limit grows: search for the first yes. 'Maximise the smallest X' (the closest pair of buoys) means the check gets harder as the limit grows: answers are yes, yes, ..., then no, and you want the last yes." },
          { kind: "text", text: "For the last yes, keep the sentinel template and flip the promises: `lo` is always a yes, `hi` is always a no. In Buoy Spacing a gap of 0 always works (any `buoys` moorings will do), and a gap one more than the whole channel never works, so those are the sentinels. The check is greedy again: sort the moorings, put the first buoy on the first mooring, and each next buoy on the first mooring at least `gap` past the last one." },
          { kind: "code", run: true, caption: "Buoy Spacing: the largest minimum gap is the last yes of a check that gets harder as the gap grows.", code: `#include <algorithm>
#include <iostream>
#include <vector>

// Can buoys go on sorted moorings with every pair at least gap apart?
bool fits(const std::vector<int>& sorted, int buoys, int gap) {
    int placed = 1, last = sorted[0];
    for (size_t i = 1; i < sorted.size(); ++i) {
        if (sorted[i] - last >= gap) { ++placed; last = sorted[i]; }
    }
    return placed >= buoys;
}

int largestMinGap(std::vector<int> moorings, int buoys) {
    std::sort(moorings.begin(), moorings.end());
    int lo = 0;                                    // invariant: gap lo fits
    int hi = moorings.back() - moorings.front() + 1;  // invariant: gap hi does not
    while (hi - lo > 1) {
        int mid = lo + (hi - lo) / 2;
        if (fits(moorings, buoys, mid)) lo = mid;  // still fits: look for bigger
        else hi = mid;
    }
    return lo;
}

int main() {
    std::vector<int> moorings{7, 1, 4, 2, 3};
    std::vector<int> sorted = moorings;
    std::sort(sorted.begin(), sorted.end());
    for (int gap = 1; gap <= 5; ++gap) std::cout << gap << (fits(sorted, 3, gap) ? " yes  " : " no   ");
    std::cout << '\\n' << largestMinGap(moorings, 3) << ' '
              << largestMinGap({5, 4, 3, 2, 1, 1000000000}, 2) << '\\n';
}
` },
          { kind: "text", text: "Why is the greedy check right? Putting each buoy on the earliest allowed mooring leaves the most room for the rest, so if any placement fits, the greedy one does. Ferry Ledger's greedy (fill each crossing as full as possible) has the same 'never worse than any other choice' argument. Interviewers ask for this sentence: the binary search is only correct if the check is." },
          { kind: "text", text: "Convoy Split (hard) asks for exactly k non-empty groups. The cost search is Ferry Ledger's, because a split into fewer than k groups can always be cut further (there are at least k wagons) without making any group heavier. The hard part is the follow-up: rebuild the split itself, and stop each group early enough that every later group still gets a wagon." },
          { kind: "pitfall", title: "Searching the wrong end", text: "Using the first-yes loop on a check that goes yes-then-no returns the first no, which is one past the answer (or worse, the loop moves the wrong end and returns 0). Before writing the loop, say which way the check flips and whether you want the first yes or the last yes." },
          { kind: "interview", text: "State the four parts in order before coding: 'The answer is a gap between 0 and the channel length. fits(gap) is greedy and O(n). Bigger gaps only get harder, so I want the last gap that fits. That is O(n log n) to sort plus O(n log D) for the search.' That one paragraph covers problem solving and communication before you type." },
        ],
      },
      {
        title: "Counting below a value: the k-th smallest",
        blocks: [
          { kind: "text", text: "A third family asks for the k-th smallest of a huge implied collection: the k-th level in a grid sorted by rows and columns (Grid Rank), or the k-th smallest gap over all n(n-1)/2 pairs (Gap Rank). Listing everything is too slow or too big, but counting is cheap: `count(v)` = how many items are at most v. It never decreases as v grows, so 'is count(v) >= k?' is a monotone check, and the answer is the smallest v where it says yes." },
          { kind: "text", text: "That smallest v is always one of the items. If it were not, `count(v - 1)` would equal `count(v)`, which is also at least k, so v would not be the smallest yes. That is why a search over plain integers still returns a real grid level, even though most integers it probes are not in the grid." },
          { kind: "code", run: true, caption: "Gap Rank in miniature: count pairs within d with a sliding window, then search for the smallest d with at least k pairs. Checked against sorting every pair.", code: `#include <algorithm>
#include <cstdlib>
#include <iostream>
#include <vector>

// Pairs i < j with sorted[j] - sorted[i] <= d, by a sliding window: O(n).
long long pairsWithin(const std::vector<int>& sorted, int d) {
    long long pairs = 0;
    int left = 0;
    for (int right = 0; right < static_cast<int>(sorted.size()); ++right) {
        while (sorted[right] - sorted[left] > d) ++left;
        pairs += right - left;                     // every left..right-1 pairs with right
    }
    return pairs;
}

int kthGap(std::vector<int> marks, long long k) {
    std::sort(marks.begin(), marks.end());
    int lo = 0, hi = marks.back() - marks.front();  // the answer is in [lo, hi]
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (pairsWithin(marks, mid) >= k) hi = mid;
        else lo = mid + 1;
    }
    return lo;
}

int main() {
    std::vector<int> marks{9, 1, 4, 15, 4, 7};
    std::vector<int> all;                         // brute force: every pair's gap
    for (size_t i = 0; i < marks.size(); ++i)
        for (size_t j = i + 1; j < marks.size(); ++j) all.push_back(std::abs(marks[i] - marks[j]));
    std::sort(all.begin(), all.end());
    bool same = true;
    for (size_t k = 1; k <= all.size(); ++k) same = same && kthGap(marks, k) == all[k - 1];
    std::cout << all.size() << " pairs, k = 1, 5, 15: " << kthGap(marks, 1) << ' '
              << kthGap(marks, 5) << ' ' << kthGap(marks, 15) << (same ? " ok" : " MISMATCH") << '\\n';
}
` },
          { kind: "text", text: "In Grid Rank the count is a staircase walk: start at the bottom-left, and in each column move up while the level is above v; that cell and every cell above it in the column are at most v, so the column adds its row index + 1 to the count, and the next column starts from the same row because columns to the right are never smaller. That is O(n) for an n x n grid, so the search is O(n log R) where R is the value range, with O(1) extra memory. In Gap Rank the window count is O(n) after an O(n log n) sort, and k reaches about 5 * 10^9, so k and the count are `long long`." },
          { kind: "pitfall", title: "Value ranges that cross zero", text: "Grid levels run from -10^9 to 10^9, so `hi - lo` is 2 * 10^9, more than INT_MAX. Even the safe midpoint overflows there. Search with `long long lo, hi, mid`, or use `std::midpoint` on `int`. And integer division rounds toward zero, so with negative values `(lo + hi) / 2` rounds up for negative sums; `lo + (hi - lo) / 2` always rounds toward lo, which is what the template needs." },
          { kind: "interview", text: "When you hear 'k-th smallest' and the items are too many to sort, ask: can I count the items at most v faster than I can list them? If yes, binary search v. Mention the alternative (a heap of row heads is O(k log n)) and why the value search wins when k is near n^2." },
        ],
      },
    ],
  },
];
