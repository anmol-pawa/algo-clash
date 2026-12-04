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
];
