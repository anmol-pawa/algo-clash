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
  {
    id: "r8-shaped-search", region: "R8", section: "R8",
    title: "Binary search on shaped data",
    summary: "Some inputs are not sorted, but they have a shape that still lets one probe rule out half of what is left: a sorted array that was cut and swapped, a single rise and fall, a grid filled row by row, a cut through two sorted arrays, or a smooth function over real numbers. Find the yes/no question the shape gives you, and the boundary search from the first lesson does the rest.",
    cardIds: ["r8-shp-signal", "r8-shp-pivot-predict", "r8-shp-compare-hi", "r8-shp-dups", "r8-shp-peak-trace", "r8-shp-peak-facts", "r8-shp-flat-trace", "r8-shp-staircase", "r8-shp-cut-cloze", "r8-shp-real-parsons", "r8-shp-eps-loop", "r8-shp-greater-error"],
    problemIds: ["turned-charts", "crest-finder", "chart-grid", "twin-tides"],
    pages: [
      {
        title: "Rotated arrays: find the drop once",
        blocks: [
          { kind: "text", text: "Turned Charts gives a strictly increasing array that was cut once and had its two parts swapped, such as `[40, 55, 70, 5, 12, 31]`. It is two sorted runs, and every value in the first run is larger than every value in the second. The only place the array goes down is the drop between them, and the smallest value sits right after it. Find that index (the rotation point) once, and every lookup becomes a plain lower bound inside the one run that could hold the value." },
          { kind: "text", text: "The yes/no question is 'is `a[i] <= a[n - 1]`?'. Values in the first run are bigger than the last value, values in the second run are not, so the answers are no, no, ..., yes, yes, and the first yes is the rotation point. The loop below asks the same thing against `a[hi]`, which works because `a[hi]` always belongs to the second run: the invariant is that the minimum lies in `[lo, hi]`, and if `a[mid] > a[hi]` the drop is to the right of mid." },
          { kind: "code", run: true, caption: "Turned Charts: one search for the rotation point, then one lower bound per lookup in the right run. Checked against a linear scan.", code: `#include <algorithm>
#include <iostream>
#include <vector>

// Index of the smallest value in a rotated, strictly increasing array.
// Invariant: the minimum is always inside [lo, hi].
int rotationPoint(const std::vector<int>& a) {
    int lo = 0, hi = static_cast<int>(a.size()) - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] > a[hi]) lo = mid + 1;  // the drop is to the right of mid
        else hi = mid;                     // [mid, hi] is sorted: the minimum is at or left of mid
    }
    return lo;
}

// Index of x, or -1. [0, pivot) holds the values >= a[0]; [pivot, n) holds the smaller ones.
int findIn(const std::vector<int>& a, int pivot, int x) {
    bool front = pivot > 0 && x >= a[0];
    auto first = a.begin() + (front ? 0 : pivot);
    auto last = front ? a.begin() + pivot : a.end();
    auto it = std::lower_bound(first, last, x);
    return it != last && *it == x ? static_cast<int>(it - a.begin()) : -1;
}

int main() {
    std::vector<int> a{40, 55, 70, 5, 12, 31};
    int pivot = rotationPoint(a);
    std::cout << "pivot " << pivot << ':';
    bool same = true;
    for (int x : {12, 40, 70, 5, 6, 99}) {
        int i = findIn(a, pivot, x);
        auto seen = std::find(a.begin(), a.end(), x);
        same = same && i == (seen == a.end() ? -1 : static_cast<int>(seen - a.begin()));
        std::cout << ' ' << i;
    }
    std::cout << (same ? " ok" : " MISMATCH") << '\\n';
    std::cout << rotationPoint({5, 12, 31}) << ' ' << rotationPoint({9, 2}) << '\\n';
}
` },
          { kind: "text", text: "Both searches are O(log n), so q lookups cost O(log n) for the pivot plus O(q log n). The common one-pass variant (at each mid, decide which half is sorted and whether x lies inside it) has the same cost but more branches to get wrong; finding the pivot first splits the problem into two pieces you already know." },
          { kind: "pitfall", title: "Duplicates break the comparison", text: "With repeated values, `a[mid] == a[hi]` says nothing about where the drop is: in `[1, 1, 1, 0, 1]` it is right of mid, in `[1, 0, 1, 1, 1]` it is left. The only safe move is `--hi` (a[hi] has a copy at mid, so the minimum survives), and on an array of equal values with one dip that makes the search O(n). Turned Charts promises distinct values; say out loud that you rely on it." },
          { kind: "interview", text: "Say why you compare with `a[hi]` and not `a[lo]`: when the array was not rotated at all, `a[mid] >= a[lo]` is true everywhere and cannot tell 'the drop is to the right' from 'there is no drop'. The last element is always in the second run, so it never has that problem." },
        ],
      },
      {
        title: "Peaks and grids",
        blocks: [
          { kind: "text", text: "Crest Finder's readings strictly rise to one crest, then strictly fall. Compare a reading with its right neighbour: if `w[mid] < w[mid + 1]` the wave is still climbing, so the crest is to the right; otherwise mid is on the crest or past it. That is a no-then-yes question again, and its first yes is the crest. Because mid rounds down and the loop runs only while `lo < hi`, `mid + 1` is always a real index." },
          { kind: "text", text: "The same test finds a local peak in any array with no two equal neighbours (pretend the values outside the array are minus infinity): walking uphill from mid must reach a peak before it falls off the end, so the half you keep always contains one. That is the classic 'find a peak' question. It does not find the global maximum of an arbitrary array, only on a single mountain, where the only peak is the crest." },
          { kind: "text", text: "Once the crest is known, each slope is sorted on its own: the rising one increasing, the falling one decreasing. Crest Finder wants the smallest index of a height, so it searches the rising slope first with `lower_bound`, and only if that misses, the falling slope with `lower_bound(..., h, std::greater<int>())`, which treats 'bigger' as 'earlier'." },
          { kind: "code", run: true, caption: "The crest by the slope test, and Chart Grid's row-by-row grid searched as one flat sorted list.", code: `#include <iostream>
#include <vector>

// The crest of a strict rise then strict fall. Invariant: the crest is in [lo, hi].
int crest(const std::vector<int>& w) {
    int lo = 0, hi = static_cast<int>(w.size()) - 1;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;           // mid < hi, so mid + 1 is a real index
        if (w[mid] < w[mid + 1]) lo = mid + 1;  // still climbing
        else hi = mid;                          // falling, or on the crest
    }
    return lo;
}

// Rows strictly increase and each row starts above the previous row's end,
// so cell k of the flat list is g[k / cols][k % cols]. Lower bound over [0, rows * cols).
void locate(const std::vector<std::vector<int>>& g, int x) {
    const int rows = static_cast<int>(g.size()), cols = static_cast<int>(g[0].size());
    int lo = 0, hi = rows * cols;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (g[mid / cols][mid % cols] < x) lo = mid + 1;
        else hi = mid;
    }
    if (lo < rows * cols && g[lo / cols][lo % cols] == x) std::cout << lo / cols << ',' << lo % cols << ' ';
    else std::cout << "-1,-1 ";
}

int main() {
    for (const auto& w : std::vector<std::vector<int>>{{1, 4, 8, 9, 6, 4, 2}, {3, 5, 7}, {9, 4, 1}, {6}})
        std::cout << crest(w) << ' ';
    std::cout << '\\n';
    std::vector<std::vector<int>> chart{{2, 5, 8}, {11, 14, 20}, {23, 30, 41}};
    for (int x : {14, 2, 41, 9}) locate(chart, x);
    std::cout << '\\n';
}
` },
          { kind: "text", text: "Chart Grid's grid reads as one sorted list row by row, so it is just an array stored in two dimensions: index k maps to row `k / cols` and column `k % cols`, and the search is O(log(m n)). A grid whose rows and columns are sorted separately (Grid Rank's) does not read as a sorted list: `[[1, 4], [2, 5]]` reads 1, 4, 2, 5. To find a value there, walk the staircase from the top-right corner (left if too big, down if too small, O(m + n)) or binary search each row (O(m log n))." },
          { kind: "pitfall", title: "Index arithmetic in a flattened grid", text: "Divide and take the remainder by the number of columns, never the number of rows: with 3 rows and 4 columns, cell 7 is row 1, column 3. And keep `rows * cols` within `int` (here it is at most 10^5); for larger grids compute it in `long long`." },
        ],
      },
      {
        title: "Cutting two arrays, and searching real numbers",
        blocks: [
          { kind: "text", text: "Twin Tides asks for the median of two sorted lists without merging them. Think of the answer as a cut: take `i` values from the front of a and `j` from the front of b so that together they are the lower half, `i + j = (m + n + 1) / 2`. Choosing i fixes j. The cut is right when every value on the left is at most every value on the right, and since each list is sorted that is just two checks: `a[i - 1] <= b[j]` and `b[j - 1] <= a[i]`." },
          { kind: "text", text: "If `a[i - 1] > b[j]`, the cut took too many values from a, so every larger i fails too: search left. If `b[j - 1] > a[i]`, it took too few: search right. So the bad cuts on each side are monotone, and binary search over i finds the good one. Search the shorter list so that j always stays between 0 and the longer list's size; that also makes the cost O(log min(m, n)). Missing neighbours at either end become sentinels: minus infinity on the left, plus infinity on the right." },
          { kind: "code", run: true, caption: "The median of two sorted lists by binary searching the cut, checked against merging them.", code: `#include <algorithm>
#include <climits>
#include <iostream>
#include <vector>

// Median of a and b together (not both empty), in O(log min(m, n)).
double median(const std::vector<int>& a, const std::vector<int>& b) {
    if (a.size() > b.size()) return median(b, a);  // cut the shorter list
    const int m = static_cast<int>(a.size()), n = static_cast<int>(b.size());
    const int leftSize = (m + n + 1) / 2;          // the left half keeps the extra value
    int lo = 0, hi = m;
    while (lo <= hi) {
        int i = lo + (hi - lo) / 2, j = leftSize - i;
        int aLeft = i > 0 ? a[i - 1] : INT_MIN, aRight = i < m ? a[i] : INT_MAX;
        int bLeft = j > 0 ? b[j - 1] : INT_MIN, bRight = j < n ? b[j] : INT_MAX;
        if (aLeft > bRight) hi = i - 1;            // took too many from a
        else if (bLeft > aRight) lo = i + 1;       // took too few from a
        else {
            int leftMax = std::max(aLeft, bLeft);
            if ((m + n) % 2 == 1) return leftMax;
            return (static_cast<double>(leftMax) + std::min(aRight, bRight)) / 2.0;
        }
    }
    return 0.0;  // unreachable: some cut always passes both checks
}

double mergedMedian(std::vector<int> a, const std::vector<int>& b) {
    a.insert(a.end(), b.begin(), b.end());
    std::sort(a.begin(), a.end());
    const size_t s = a.size();
    return s % 2 == 1 ? a[s / 2] : (static_cast<double>(a[s / 2 - 1]) + a[s / 2]) / 2.0;
}

int main() {
    std::vector<std::pair<std::vector<int>, std::vector<int>>> cases{
        {{1, 3, 8}, {2, 4, 9, 10}}, {{1, 3, 8}, {2, 4, 9}}, {{}, {5}}, {{-4, -1, 6}, {0}}, {{5, 5}, {5, 5, 5}}};
    bool same = true;
    for (const auto& [a, b] : cases) {
        double got = median(a, b);
        same = same && got == mergedMedian(a, b);
        std::cout << got << ' ';
    }
    std::cout << (same ? "ok" : "MISMATCH") << '\\n';
}
` },
          { kind: "text", text: "The last shape is a real-valued answer: the x where a rising function reaches a target, such as a square root. The search is the same, with `lo = mid` and `hi = mid` (no plus or minus one, there is no 'next' real number). Do not loop until `hi - lo` is below some epsilon. Run a fixed number of halvings instead: each one halves the gap, and 100 of them shrink any starting range of doubles down to neighbouring values." },
          { kind: "code", run: true, caption: "A square root by 100 halvings, compared with std::sqrt.", code: `#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>

// The x >= 0 with x * x == c. Invariant: lo * lo < c <= hi * hi (or the range has collapsed).
double squareRoot(double c) {
    double lo = 0.0, hi = std::max(1.0, c);
    for (int step = 0; step < 100; ++step) {  // a fixed count: always terminates
        double mid = lo + (hi - lo) / 2;
        if (mid * mid < c) lo = mid;
        else hi = mid;
    }
    return hi;
}

int main() {
    bool close = true;
    std::cout << std::fixed << std::setprecision(9);
    for (double c : {2.0, 0.25, 1e12}) {
        double r = squareRoot(c);
        close = close && std::abs(r - std::sqrt(c)) <= 1e-9 * std::max(1.0, std::sqrt(c));
        std::cout << r << ' ';
    }
    std::cout << (close ? "ok" : "FAR") << '\\n';
}
` },
          { kind: "pitfall", title: "An epsilon loop can run forever", text: "Doubles near 10^9 are about 1.2 * 10^-7 apart, so with a gap test like `hi - lo > 1e-9` the gap can never get that small: mid rounds to lo or hi and nothing changes. A fixed count of 100 halvings always ends, and costs 100 checks. If the problem allows an absolute error, compare the final gap with it after the loop, not as the loop condition." },
          { kind: "interview", text: "For Twin Tides, say the cut definition first ('i from a, leftSize - i from b, every left value at most every right value'), then the two checks and which way each one moves i, then the sentinels for empty sides. Interviewers usually stop people who start with index juggling; the cut picture is what they want to hear." },
        ],
      },
    ],
  },
];
