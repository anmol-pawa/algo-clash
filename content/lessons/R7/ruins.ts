import type { Lesson } from "@/lib/lessons/types";

/** R7 Recursion Ruins (CURRICULUM R7): recursion and divide & conquer. Original wording. */
export const r7Lessons: Lesson[] = [
  {
    id: "r7-recursion-induction", region: "R7", section: "R7",
    title: "Recursion: trust the smaller case",
    summary: "A recursive function is a proof by induction that runs. Handle the smallest input directly, assume the call works on anything smaller, and build the answer from it. Then draw the recursion tree: its node count is the time, its height is the stack space.",
    cardIds: ["r7-rec-signal", "r7-rec-order-predict", "r7-rec-missing-base", "r7-rec-calls-trace", "r7-rec-two-calls-predict", "r7-rec-memo-trace", "r7-rec-sum-parsons", "r7-rec-sum-cloze", "r7-rec-lambda-error", "r7-rec-depth", "r7-rec-tail", "r7-rec-glyph-state"],
    problemIds: ["glyph-brackets"],
    pages: [
      {
        title: "Recursion is induction",
        blocks: [
          { kind: "text", text: "Write down what the function promises before you write its body, for example 'sumFrom(v, i) returns the sum of v[i] to the end'. Then you need two things. A base case answers the smallest input with no call at all (here, `i == v.size()` is the empty suffix, whose sum is 0). A step that answers a bigger input by calling the function on a strictly smaller one, and trusts the promise for that call. If every call shrinks the input toward a base case, the function is correct by induction. You never trace the whole chain in your head." },
          { kind: "code", run: true, caption: "Two small recursions. Each call shrinks the input: one index further, one digit shorter.", code: `#include <iostream>
#include <vector>

// Promise: returns v[i] + v[i + 1] + ... + v.back().
long long sumFrom(const std::vector<int>& v, std::size_t i) {
    if (i == v.size()) return 0;  // base case: empty suffix
    return v[i] + sumFrom(v, i + 1);  // trust the promise for i + 1
}

// Promise: the number of decimal digits of n, for n >= 0.
int digitCount(int n) {
    if (n < 10) return 1;  // base case: one digit
    return 1 + digitCount(n / 10);  // drop the last digit
}

int main() {
    std::vector<int> v{4, 8, 15, 16, 23, 42};
    std::cout << sumFrom(v, 0) << ' ' << digitCount(90210) << '\\n';
}
` },
          { kind: "text", text: "Where you put work relative to the call decides when it happens. Work before the call runs on the way down, in the order the calls are made. Work after the call runs on the way back up, in reverse order, once the smaller problem is solved. Printing before and after the same call shows both." },
          { kind: "code", run: true, caption: "Work before the call runs on the way down; work after it runs on the way back up.", code: `#include <iostream>

void echo(int n) {
    if (n == 0) return;
    std::cout << "down " << n << '\\n';
    echo(n - 1);
    std::cout << "up " << n << '\\n';
}

int main() { echo(3); }
` },
          { kind: "pitfall", title: "A base case the input can skip", text: "`if (n == 1) return 1; return n * f(n - 2);` works for odd `n` and never stops for even `n`: 4, 2, 0, -2 ... jumps past 1. The calls never end, the stack overflows and the program crashes. Make the base case cover every way the input can shrink (`n <= 1`), and check that each step really moves toward it." },
        ],
      },
      {
        title: "The recursion tree",
        blocks: [
          { kind: "text", text: "Draw each call as a node and each call it makes as a child. That is the recursion tree, and it answers both cost questions. Time is the total work over all nodes. Extra space is the height of the tree, because only one root-to-leaf path of frames is on the call stack at any moment. A function that makes one call per level (like `sumFrom`) has a path for a tree: n nodes and depth n. A function that makes two calls per level can have exponentially many nodes while the depth stays n." },
          { kind: "code", run: true, caption: "Naive Fibonacci: count the nodes of the recursion tree and its height.", code: `#include <iostream>

struct Stats {
    long long calls = 0;
    int depth = 0;
    int maxDepth = 0;
};

long long fib(int n, Stats& s) {
    ++s.calls;
    ++s.depth;
    if (s.depth > s.maxDepth) s.maxDepth = s.depth;
    long long result = (n < 2) ? n : fib(n - 1, s) + fib(n - 2, s);
    --s.depth;
    return result;
}

int main() {
    for (int n : {10, 20, 30}) {
        Stats s;
        long long f = fib(n, s);
        std::cout << "fib(" << n << ") = " << f << "  calls = " << s.calls
                  << "  depth = " << s.maxDepth << '\\n';
    }
}
` },
          { kind: "text", text: "Adding 10 to n multiplies the calls by about 123, while the depth only grows by 10. The calls grow like 1.618^n (the golden ratio), because the tree recomputes the same small values again and again: `fib(n - 2)` is computed once by the root and again inside `fib(n - 1)`. The depth is n, so the stack is never the problem here; the time is." },
          { kind: "idiom", title: "Count the tree before you code", text: "Before writing a recursion, say three numbers: how many calls each node makes (the branching), how deep the tree goes, and how much work one node does outside its calls. Branching b and depth d give up to b^d nodes. If that is too big, look for repeated subproblems." },
          { kind: "pitfall", title: "Stack overflow from depth, not from work", text: "Each frame costs stack memory, and the default stack is a few megabytes (often 1 MB on Windows and 8 MB on Linux). A recursion that is n deep for n = 10^6, such as a recursive walk down a long linked list or a degenerate tree, can crash even though it does only O(n) work. If the depth can reach about 10^5 or more, write a loop or keep an explicit stack." },
          { kind: "interview", text: "State the complexity from the tree: 'two calls per level and depth n, so up to 2^n calls; the stack holds n frames'. Interviewers listen for both time and the recursion's space, which candidates often forget." },
        ],
      },
      {
        title: "Memoisation and tail calls",
        blocks: [
          { kind: "text", text: "When the tree repeats subproblems, remember each answer the first time you compute it and return it from the memo after that. Now each distinct argument does its work once, so the time is (number of distinct subproblems) x (work per subproblem). For Fibonacci that is n + 1 values with O(1) work each. This is the bridge to dynamic programming, which later regions build on." },
          { kind: "code", run: true, caption: "The same Fibonacci with a memo: each distinct n is expanded once.", code: `#include <iostream>
#include <vector>

long long fib(int n, std::vector<long long>& memo, long long& calls) {
    ++calls;
    if (n < 2) return n;
    if (memo[n] != -1) return memo[n];  // already solved
    memo[n] = fib(n - 1, memo, calls) + fib(n - 2, memo, calls);
    return memo[n];
}

int main() {
    for (int n : {10, 30, 90}) {
        std::vector<long long> memo(n + 1, -1);
        long long calls = 0;
        long long f = fib(n, memo, calls);
        std::cout << "fib(" << n << ") = " << f << "  calls = " << calls << '\\n';
    }
}
` },
          { kind: "text", text: "Glyph Brackets is the same move on a bigger state. 'Every bracketing' means: pick the operator that runs last, solve the left and the right sides recursively, and combine. Each side is a contiguous range of numbers, so there are only O(n^2) distinct ranges even though the number of bracketings grows like the Catalan numbers. Memoise on the range (i, j) and the work collapses to O(n^3)." },
          { kind: "text", text: "A tail call is a recursive call that is the very last thing the function does, with nothing left to combine afterwards: `return gcd(b, a % b);` is one, while `return n * fact(n - 1);` is not (the multiply waits for the result). A tail-recursive function turns into a loop mechanically: replace the call with 'update the parameters and jump to the top'." },
          { kind: "code", run: true, caption: "A tail-recursive gcd and the loop it becomes.", code: `#include <iostream>

long long gcdRec(long long a, long long b) {
    if (b == 0) return a;
    return gcdRec(b, a % b);  // tail call: nothing to do afterwards
}

long long gcdLoop(long long a, long long b) {
    while (b != 0) {  // same parameters, updated in place
        long long r = a % b;
        a = b;
        b = r;
    }
    return a;
}

int main() {
    std::cout << gcdRec(1071, 462) << ' ' << gcdLoop(1071, 462) << '\\n';
}
` },
          { kind: "pitfall", title: "C++ does not promise tail-call elimination", text: "Optimising compilers often turn a tail call into a jump at `-O2`, but the standard does not require it, and debug builds usually keep every frame. Never rely on it for deep recursion. If the depth can be large, write the loop yourself." },
          { kind: "interview", text: "When you write a recursive solution, offer the follow-up before you are asked: 'this is O(n) deep; if the input can be a million long I would convert it to a loop or an explicit stack'. That one sentence shows you know where the code breaks." },
        ],
      },
    ],
  },
  {
    id: "r7-divide-conquer", region: "R7", section: "R7",
    title: "Divide and conquer: split, solve, combine",
    summary: "Cut the input into parts, solve each part recursively, then combine the answers. Merge sort combines in O(n) per level over log n levels. The merge is also the place to count pairs across the two halves. Quickselect recurses into one side only, so its expected work is a shrinking series that adds up to O(n).",
    cardIds: ["r7-dc-signal", "r7-dc-merge-cost", "r7-dc-merge-predict", "r7-dc-inversions-trace", "r7-dc-ties", "r7-dc-merge-parsons", "r7-dc-count-cloze", "r7-dc-sort-error", "r7-dc-reverse-pairs", "r7-dc-census", "r7-dc-partition-trace", "r7-dc-quickselect"],
    problemIds: ["shard-order", "chain-sort", "toppled-pillars", "shattered-mirrors", "shadow-census", "relic-rank"],
    pages: [
      {
        title: "Merge sort and its recursion tree",
        blocks: [
          { kind: "text", text: "Divide and conquer has three steps. Split the input into parts that are smaller copies of the same problem. Solve each part recursively. Combine the part answers into the whole answer. All the cleverness is in the combine step: if it is cheap, the whole algorithm is fast. Merge sort splits a range in half, sorts each half, and merges the two sorted halves in one pass with two pointers." },
          { kind: "code", run: true, caption: "Top-down merge sort on half-open ranges [lo, hi) with one shared buffer. It also adds up how many elements each level of the recursion tree merges.", code: `#include <iostream>
#include <vector>

// Sorts v[lo, hi). work[d] counts the elements merged at recursion depth d.
void mergeSort(std::vector<int>& v, std::vector<int>& buf, int lo, int hi,
               int depth, std::vector<int>& work) {
    if (hi - lo <= 1) return;  // base case: 0 or 1 element is sorted
    const int mid = lo + (hi - lo) / 2;
    mergeSort(v, buf, lo, mid, depth + 1, work);
    mergeSort(v, buf, mid, hi, depth + 1, work);
    // Combine: both halves are sorted; take the smaller front each time.
    int i = lo, j = mid, out = lo;
    while (i < mid && j < hi) buf[out++] = (v[i] <= v[j]) ? v[i++] : v[j++];
    while (i < mid) buf[out++] = v[i++];  // leftovers of the left half
    while (j < hi) buf[out++] = v[j++];   // leftovers of the right half
    for (int k = lo; k < hi; ++k) v[k] = buf[k];
    work[depth] += hi - lo;
}

int main() {
    std::vector<int> v{38, 27, 43, 3, 9, 82, 10, 3};
    std::vector<int> buf(v.size()), work(4, 0);
    mergeSort(v, buf, 0, static_cast<int>(v.size()), 0, work);
    for (const int x : v) std::cout << x << ' ';
    std::cout << '\\n';
    for (int d = 0; d < 3; ++d) std::cout << "depth " << d << ": " << work[d] << " merged\\n";
}
` },
          { kind: "text", text: "Read the cost off the recursion tree. Each level splits the ranges again, but together the ranges at one level still cover all n elements, so every level merges n elements in total. The ranges halve each time, so there are about log2 n levels. Total: O(n log n) time. The extra space is the O(n) buffer plus O(log n) stack frames. In recurrence form this is T(n) = 2T(n/2) + O(n); the Master theorem lesson turns that pattern into a rule." },
          { kind: "idiom", title: "Half-open ranges and one buffer", text: "Use [lo, hi) with `mid = lo + (hi - lo) / 2`: the halves [lo, mid) and [mid, hi) never overlap, a range of size 1 is the natural base case, and the midpoint cannot overflow. Allocate the buffer once and pass it down. A new vector in every call costs an allocation per node of the tree." },
          { kind: "pitfall", title: "Forgetting the leftovers", text: "The main merge loop stops as soon as one half runs out. The other half still has elements, already sorted and all larger than what was taken. Forgetting the two leftover loops silently drops them. Taking ties from the left (`<=`) also keeps the sort stable: equal elements stay in their original order." },
        ],
      },
      {
        title: "Counting pairs during the merge",
        blocks: [
          { kind: "text", text: "Many 'count the pairs i < j with some relation' problems are divide and conquer in disguise. Every pair is either inside the left half, inside the right half, or crosses the middle. The recursive calls count the first two kinds. The crossing pairs are the combine step's job, and they are easy to count because both halves are sorted at that point." },
          { kind: "text", text: "Counting inversions (pairs with `a[i] > a[j]`): during the merge, when the right element `v[j]` is taken first, it is smaller than the left element `v[i]` and therefore smaller than everything still waiting in the left half, `v[i..mid)`. That is `mid - i` crossing inversions found in one step. When the left element is taken, it forms no inversion with the rest of the right half." },
          { kind: "code", run: true, caption: "Count inversions in the merge, checked against the O(n^2) count of all pairs.", code: `#include <iostream>
#include <vector>

long long sortCount(std::vector<int>& v, std::vector<int>& buf, int lo, int hi) {
    if (hi - lo <= 1) return 0;
    const int mid = lo + (hi - lo) / 2;
    long long count = sortCount(v, buf, lo, mid) + sortCount(v, buf, mid, hi);
    int i = lo, j = mid, out = lo;
    while (i < mid && j < hi) {
        if (v[i] <= v[j]) {
            buf[out++] = v[i++];  // ties go left: an equal pair is not an inversion
        } else {
            count += mid - i;     // v[j] is smaller than every v[i..mid)
            buf[out++] = v[j++];
        }
    }
    while (i < mid) buf[out++] = v[i++];
    while (j < hi) buf[out++] = v[j++];
    for (int k = lo; k < hi; ++k) v[k] = buf[k];
    return count;
}

int main() {
    const std::vector<int> original{5, 3, 8, 3, 1, 9, 2};
    long long brute = 0;
    for (std::size_t i = 0; i < original.size(); ++i)
        for (std::size_t j = i + 1; j < original.size(); ++j)
            if (original[i] > original[j]) ++brute;
    std::vector<int> v = original, buf(v.size());
    std::cout << sortCount(v, buf, 0, static_cast<int>(v.size())) << ' ' << brute << '\\n';
}
` },
          { kind: "text", text: "Variants change what you count, not the shape. Shattered Mirrors counts pairs with `a[i] > k * a[j]`. That condition is not the merge's ordering, so count first with a separate two-pointer pass over the two sorted halves (both pointers only move forward, so it is O(n) per level), and only then merge normally. Shadow Census needs a count for every position, not one total. Sort an array of original indices instead of values, and when a left element leaves the merge, credit it with the number of right elements already taken: those are exactly the smaller values to its right." },
          { kind: "pitfall", title: "Counting inside the merge when the condition differs", text: "Driving the merge itself with `a[i] > k * a[j]` decides which element to output by the counting rule, not by value. For k > 1 the merged range is then no longer sorted, and every count above it is wrong. Count and merge are two passes whenever the counted relation is not the sort order." },
          { kind: "interview", text: "Say the split out loud: 'every pair is left-left, right-right or crossing; recursion counts the first two; both halves are sorted, so the crossing pairs take one linear pass'. Then mention the alternative (a Fenwick tree over compressed values, also O(n log n)) to show you know more than one tool." },
        ],
      },
      {
        title: "Quickselect: recurse into one side",
        blocks: [
          { kind: "text", text: "To find the k-th largest element you do not need the whole array sorted. Partition around a pivot: smaller values to the left, equal values in the middle, larger values to the right. The target index now falls into exactly one of the three blocks. If it is in the middle block, the pivot is the answer. Otherwise recurse into the one side that contains it and ignore the other side completely." },
          { kind: "code", run: true, caption: "Quickselect with a random pivot and a three-way partition, compared with std::nth_element.", code: `#include <algorithm>
#include <iostream>
#include <random>
#include <vector>

// Returns the value that would sit at index target if v were sorted ascending.
int select(std::vector<int> v, int target, std::mt19937& rng) {
    int lo = 0, hi = static_cast<int>(v.size()) - 1;
    while (true) {
        const int pivot = v[std::uniform_int_distribution<int>(lo, hi)(rng)];
        // [lo, lt) < pivot, [lt, gt] == pivot, (gt, hi] > pivot
        int lt = lo, i = lo, gt = hi;
        while (i <= gt) {
            if (v[i] < pivot) std::swap(v[lt++], v[i++]);
            else if (v[i] > pivot) std::swap(v[i], v[gt--]);
            else ++i;
        }
        if (target < lt) hi = lt - 1;        // answer is in the smaller block
        else if (target > gt) lo = gt + 1;   // answer is in the larger block
        else return pivot;                    // answer equals the pivot
    }
}

int main() {
    std::mt19937 rng(7);
    const std::vector<int> v{7, 2, 9, 4, 7, 7, 1, 8, 7, 3};
    const int n = static_cast<int>(v.size());
    for (const int k : {1, 3, 6}) {
        std::vector<int> w = v;
        std::nth_element(w.begin(), w.begin() + (n - k), w.end());
        std::cout << "k = " << k << ": " << select(v, n - k, rng) << ' ' << w[n - k] << '\\n';
    }
}
` },
          { kind: "text", text: "Why is this fast? A random pivot lands in the middle half of the values about half the time, and then the side you keep has at most 3/4 of the elements. So the expected work is n + (3/4)n + (3/4)^2 n + ..., a geometric series bounded by a constant times n: expected O(n). On average it behaves like T(n) = T(n/2) + O(n): one call instead of merge sort's two. The worst case is still O(n^2), when the pivot is the smallest or largest value again and again. A fixed first-element pivot hits that on sorted input; a random pivot makes it vanishingly unlikely." },
          { kind: "pitfall", title: "Two-way partitions and many duplicates", text: "With a two-way partition (< pivot versus >= pivot), an array where most values are equal keeps all the duplicates on one side, so each round removes almost nothing and the time degrades to O(n^2). The three-way partition puts every copy of the pivot in the middle block in one pass, and the loop stops the moment the target lands there." },
          { kind: "idiom", title: "Know the library call", text: "`std::nth_element(first, nth, last)` does this in average linear time: afterwards `*nth` is the element a full sort would put there, and the elements before it are no larger. For the k-th largest use the position `n - k`, or pass `std::greater<>()` and the position `k - 1`." },
          { kind: "interview", text: "For 'k-th largest', give the options with their costs: sort, O(n log n); a min-heap of size k, O(n log k) and good for streams; quickselect, expected O(n) but O(n^2) worst case and it reorders the input. Pick one and say why. Interviewers want the trade-off, not just the fastest name." },
        ],
      },
    ],
  },
];
