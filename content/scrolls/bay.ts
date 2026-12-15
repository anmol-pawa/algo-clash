import type { Scroll } from "@/lib/forge/types";

/** CUR §4 #1 "binary search, half-open lower bound". Template equals content/problems/R8/tide-span/solution.cpp (tested). */
export const lowerBoundScroll: Scroll = {
  id: "lower-bound",
  cur: 1,
  title: "Scroll of the Half-Open Bound",
  region: "R8",
  blurb: "Keep [lo, hi) so that everything left of lo is too small and everything from hi on is big enough; shrink until they meet, and lo is the first index that qualifies.",
  problemId: "tide-span",
  template: `class Solution {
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
`,
  annotations: [
    { line: 5, note: "Reserve once: one pair per query, so push_back never reallocates mid-loop." },
    { line: 8, note: "One O(log n) search per query. Expanding left and right from any hit would cost O(run length), which is the whole log when one reading repeats." },
    { line: 9, note: "The lower bound is only a position. Check it is inside the array before reading it, then check the value really is h: an absent h still gets a position, the place it would be inserted." },
    { line: 14, note: "The last h sits just before the first reading greater than h. Two searches with the same shape, differing only in < versus <=." },
    { line: 22, note: "lo starts at 0: nothing is known yet, and no index is ruled out on the left." },
    { line: 23, note: "hi starts at size(), one past the end. It is never read, so it is a safe sentinel meaning 'no index qualifies'. The answer is always in [0, n]." },
    { line: 24, note: "lo < hi, not lo <= hi. The window [lo, hi) is empty exactly when they meet, and then lo is the answer." },
    { line: 25, note: "lo + (hi - lo) / 2 never overflows, and because it rounds down, mid < hi always holds, so a[mid] is a real element." },
    { line: 26, note: "a[mid] is too small, so mid and everything before it is too small: move lo past it. The + 1 is what guarantees progress." },
    { line: 27, note: "a[mid] is big enough, so it might be the answer: keep it inside the window by setting hi = mid, not mid - 1." },
    { line: 29, note: "When the loop ends lo == hi, and the invariant says lo is the first index that is not too small (or n if none is)." },
    { line: 38, note: "<= moves equal readings to the left side, so this search returns the first index strictly greater than h: an upper bound." },
  ],
  traceCardIds: [
    "forge-lower-bound-trace-basic",
    "forge-lower-bound-trace-edges",
    "forge-lower-bound-trace-run",
    "forge-lower-bound-trace-window",
    "forge-lower-bound-trace-extremes",
  ],
  commonBugs: [
    "Writing while (lo <= hi) with hi = n reads a[n] once the window closes on the right edge.",
    "Setting hi = mid - 1 after a yes throws away the index that might be the answer.",
    "Setting lo = mid (without + 1) loops forever when hi = lo + 1, because mid rounds down to lo.",
    "Reading readings[first] before checking first < n: an h larger than every reading puts first at n, one past the end.",
    "Treating the lower bound as 'found': an absent h still gets its insertion point, so the value must be compared.",
    "Computing (lo + hi) / 2 in int overflows once both are near 2^31; lo + (hi - lo) / 2 does not.",
  ],
};

/** CUR §4 #2 "binary search on the answer". Template equals content/problems/R8/ferry-ledger/solution.cpp (tested). */
export const answerSearchScroll: Scroll = {
  id: "answer-search",
  cur: 2,
  title: "Scroll of the Answer Probe",
  region: "R8",
  blurb: "When a yes/no check flips only once as the answer grows, binary search the answer itself: O(log range) checks instead of trying every value.",
  problemId: "ferry-ledger",
  template: `class Solution {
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
`,
  annotations: [
    { line: 5, note: "Lower end: a capacity below the heaviest crate can never carry it, so every value under max_element fails." },
    { line: 6, note: "Upper end: the total weight carries everything in one crossing, so it always works. 0LL makes accumulate add in long long; with 0 it adds in int and overflows." },
    { line: 8, note: "Same half-open shape as a lower bound: the window holds the first capacity that works, and it closes when lo meets hi." },
    { line: 9, note: "mid is a long long. Capacities go up to 10^14 here, far past INT_MAX." },
    { line: 10, note: "A yes keeps mid as a candidate (hi = mid). This is only correct because the check is monotone: if a capacity works, every larger one works too." },
    { line: 11, note: "A no rules out mid and everything smaller, so lo jumps past it." },
    { line: 13, note: "lo == hi: the smallest capacity that works. It is a real capacity because hi always pointed at one that works." },
    { line: 18, note: "The check is its own function. Saying 'here is my check, and here is why it is monotone' out loud is half the interview answer." },
    { line: 19, note: "Count crossings starting at 1: the first crossing exists before any crate is loaded." },
    { line: 20, note: "The running load is long long, so load + w cannot overflow even when it holds many crates near 10^9." },
    { line: 22, note: "Greedy is optimal: loading as much as fits now never makes a later crossing worse, because the crates must stay in order." },
    { line: 26, note: "The crate always goes on board, onto the current load or as the first crate of a new crossing. That relies on capacity >= every crate, which lo guarantees." },
  ],
  traceCardIds: [
    "forge-answer-search-trace-basic",
    "forge-answer-search-trace-every-day",
    "forge-answer-search-trace-overflow",
    "forge-answer-search-trace-check-table",
    "forge-answer-search-trace-probes",
  ],
  commonBugs: [
    "Starting lo at 0 or 1 instead of the heaviest crate: the greedy check then loads a crate that does not fit and reports too few crossings.",
    "Summing with accumulate(..., 0) adds in int and overflows; the initial value must be 0LL.",
    "Keeping mid in int: the search range runs up to n * 10^9.",
    "Flipping the branches (hi = mid on a no) searches for the wrong boundary.",
    "Starting the crossing count at 0 undercounts by one, so every answer comes out too small.",
    "Trying capacities upward one at a time is correct but O(n * S): the TLE trap this scroll exists to avoid.",
  ],
};
