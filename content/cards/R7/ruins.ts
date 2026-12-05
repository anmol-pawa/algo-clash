import type { Card } from "@/lib/cards/types";

/** R7 Recursion Ruins cards. Predict, trace, parsons, cloze and compiler-error results are computed by g++ (content/cards/generated.json). */
export const r7Cards: Card[] = [
  // ---- Recursion as induction, recursion trees, memoisation, tail calls
  {
    id: "r7-rec-signal", kind: "mcq", region: "R7", tags: ["recursion", "recognition"],
    prompt: "What makes a recursive function correct by induction?",
    choices: ["A base case answered without recursing, and every other call made on a strictly smaller input that moves toward a base case", "At least two recursive calls per invocation", "A global counter that stops the recursion after enough calls", "Every call receives the same arguments as its caller"],
    answer: 0,
    explanation: "The base case is the induction's starting point and the shrinking call is the step. If each call is on something smaller and every chain of calls ends in a base case, trusting the call for the smaller input is justified.",
  },
  {
    id: "r7-rec-order-predict", kind: "predict", region: "R7", tags: ["recursion", "call-order"],
    prompt: "What does this program print?",
    code: `#include <iostream>

void walk(int n) {
    if (n == 0) return;
    std::cout << n << ' ';
    walk(n - 1);
    std::cout << n * 10 << ' ';
}

int main() {
    walk(3);
    std::cout << '\\n';
}
`,
    explanation: "Output before the call happens on the way down (3, 2, 1). Output after the call happens on the way back up, innermost first (10, 20, 30).",
  },
  {
    id: "r7-rec-missing-base", kind: "mcq", region: "R7", tags: ["recursion", "base-case"],
    prompt: "`int f(int n) { if (n == 1) return 1; return n * f(n - 2); }` What happens when you call `f(6)`?",
    choices: ["The calls go 6, 4, 2, 0, -2, ... and never hit the base case, so the stack overflows", "It returns 48", "It returns 0", "It does not compile because f calls itself"],
    answer: 0,
    explanation: "Stepping by 2 from an even number skips 1. Write the base case as `n <= 1` so every path the input can take ends in it.",
  },
  {
    id: "r7-rec-calls-trace", kind: "trace", region: "R7", tags: ["recursion", "recursion-tree", "trace"],
    prompt: "How many times is `f` called in total (the number of nodes in the recursion tree)? Type what the program prints.",
    code: `#include <iostream>

int calls = 0;

int f(int n) {
    ++calls;
    if (n < 2) return n;
    return f(n - 1) + f(n - 2);
}

int main() {
    f(7);
    std::cout << calls << '\\n';
}
`,
    explanation: "Let C(n) be the calls for f(n): C(0) = C(1) = 1 and C(n) = 1 + C(n - 1) + C(n - 2). That gives 1, 1, 3, 5, 9, 15, 25, 41. In general C(n) = 2 * fib(n + 1) - 1, which grows exponentially.",
  },
  {
    id: "r7-rec-two-calls-predict", kind: "predict", region: "R7", tags: ["recursion", "recursion-tree", "call-order"],
    prompt: "What does this program print?",
    code: `#include <iostream>

void ruler(int n) {
    if (n == 0) return;
    ruler(n - 1);
    std::cout << n;
    ruler(n - 1);
}

int main() {
    ruler(3);
    std::cout << '\\n';
}
`,
    explanation: "Each call prints its left subtree, then itself, then its right subtree: an in-order walk of the recursion tree. ruler(1) prints 1, ruler(2) prints 121 and ruler(3) prints 121 3 121. The output has 2^n - 1 digits.",
  },
  {
    id: "r7-rec-memo-trace", kind: "trace", region: "R7", tags: ["recursion", "memoisation", "trace"],
    prompt: "With the memo in place, how many times is `f` called for n = 40? Type what the program prints.",
    code: `#include <iostream>
#include <vector>

long long calls = 0;

long long f(int n, std::vector<long long>& memo) {
    ++calls;
    if (n < 2) return n;
    if (memo[n] != -1) return memo[n];
    return memo[n] = f(n - 1, memo) + f(n - 2, memo);
}

int main() {
    std::vector<long long> memo(41, -1);
    long long value = f(40, memo);
    std::cout << value << ' ' << calls << '\\n';
}
`,
    explanation: "Each n from 40 down to 2 is expanded once and makes two calls. The first call, f(n - 1), goes all the way down; by the time f(n - 2) is called, it is already in the memo (or a base case) and returns at once. So there are 1 + 2 * 39 = 79 calls instead of about 330 million.",
  },
  {
    id: "r7-rec-sum-parsons", kind: "parsons", region: "R7", tags: ["recursion", "parsons"],
    prompt: "Order the lines so the program sums the vector recursively and prints 20.",
    lines: [
      "#include <iostream>",
      "#include <vector>",
      "int sumFrom(const std::vector<int>& v, std::size_t i) {",
      "    if (i == v.size()) return 0;",
      "    return v[i] + sumFrom(v, i + 1);",
      "}",
      "int main() {",
      "    std::vector<int> v{2, 7, 1, 8, 2};",
      "    std::cout << sumFrom(v, 0) << '\\n';",
      "}",
    ],
    explanation: "The base case comes first so the empty suffix returns before indexing. The step adds one element and trusts the call for the shorter suffix.",
  },
  {
    id: "r7-rec-sum-cloze", kind: "cloze", region: "R7", tags: ["recursion", "cloze"],
    prompt: "Fill the blanks so the function returns the largest element of v[i..end] and the program prints 9.",
    template: `#include <algorithm>
#include <iostream>
#include <vector>

int maxFrom(const std::vector<int>& v, std::size_t i) {
    if (i == v.size() - ___) return v[i];
    return std::max(v[i], maxFrom(v, ___));
}

int main() {
    std::vector<int> v{4, 9, 2, 6};
    std::cout << maxFrom(v, 0) << '\\n';
}
`,
    blanks: [["1"], ["i + 1", "1 + i", "++i", "i += 1"]],
    explanation: "A maximum needs at least one element, so the base case is the last element (`i == v.size() - 1`), not the empty suffix. The step shrinks the suffix by one.",
  },
  {
    id: "r7-rec-lambda-error", kind: "compilerError", region: "R7", tags: ["recursion", "lambda", "compiler-errors"],
    prompt: "This code does not compile. What is the cause?",
    code: `#include <iostream>

int main() {
    auto fact = [&](int n) -> long long {
        return n <= 1 ? 1 : n * fact(n - 1);
    };
    std::cout << fact(5) << '\\n';
}
`,
    choices: ["The lambda names `fact` inside its own initialiser, before the type of `fact` has been deduced", "A lambda cannot return `long long`", "`[&]` cannot capture a local variable", "The ternary operator cannot mix `int` and `long long`"],
    answer: 0,
    explanation: "An `auto` variable has no type until its initialiser is finished, so the lambda body cannot call it. Write a named function, store the lambda in a `std::function<long long(int)>`, or pass the lambda to itself as a parameter (in C++23, use an explicit `this` parameter).",
  },
  {
    id: "r7-rec-depth", kind: "mcq", region: "R7", tags: ["recursion", "complexity", "stack"],
    prompt: "`sumFrom(v, i)` recurses once per element. What is its extra space for a vector of n elements, and why does it matter?",
    choices: ["O(n) call-stack frames; for n near 10^6 it can overflow a default stack even though the work is only O(n)", "O(1), because the function stores no containers", "O(log n), like binary search", "O(n^2), because each frame copies the vector"],
    answer: 0,
    explanation: "The recursion tree is a path of n nodes, and all of them are on the stack at the deepest point. The vector is passed by const reference, so frames are small, but there are n of them. A loop computes the same sum in O(1) extra space.",
  },
  {
    id: "r7-rec-tail", kind: "multi", region: "R7", tags: ["recursion", "tail-call"],
    prompt: "Which of these statements about tail calls in C++ are true? Select all that apply.",
    choices: ["`return gcd(b, a % b);` is a tail call", "`return n * fact(n - 1);` is a tail call", "The C++ standard guarantees that tail calls do not grow the stack", "A tail-recursive function can be rewritten as a loop that updates its parameters"],
    answers: [0, 3],
    explanation: "In `n * fact(n - 1)` the multiplication still waits for the result, so the frame must stay. Compilers often optimise true tail calls at -O2, but the standard does not require it, so deep recursion should be turned into a loop by hand.",
  },
  {
    id: "r7-rec-glyph-state", kind: "mcq", region: "R7", tags: ["recursion", "memoisation", "divide-and-conquer"],
    prompt: "Glyph Brackets asks for the smallest and largest value over every bracketing of n numbers. You recurse by choosing the operator that runs last. What should the memo key be, and what does the memoised solution cost?",
    choices: ["The range of numbers (i, j): O(n^2) states with O(n) split points each, so O(n^3) time", "The whole expression string: one state, O(n) time", "The number of brackets placed so far: O(n) states, O(n) time", "No memo is possible; the time is Catalan(n - 1)"],
    answer: 0,
    explanation: "Every subproblem is a contiguous range, so the same range appears under many bracketings. Store the (min, max) pair per range: the extremes of a product or difference can come from any pairing of the two sides' extremes (two negative minimums multiply to a large maximum), so both are needed.",
  },
  // ---- Divide and conquer: merge sort, counting in the merge, quickselect
  {
    id: "r7-dc-signal", kind: "mcq", region: "R7", tags: ["divide-and-conquer", "recognition"],
    prompt: "Which task is the clearest fit for divide and conquer with a merge-style combine step?",
    choices: ["Count the pairs i < j with a[i] > 3 * a[j] in an array of 10^5 integers", "Find the first repeated value while scanning a stream", "Check whether a string of brackets is balanced", "Return the most frequent element of an array"],
    answer: 0,
    explanation: "A pair either lies inside one half or crosses the middle. Recursion counts the inside pairs, and once both halves are sorted the crossing pairs take one two-pointer pass, for O(n log n) overall. The other tasks are single scans with a hash set, a stack or a hash map.",
  },
  {
    id: "r7-dc-merge-cost", kind: "mcq", region: "R7", tags: ["divide-and-conquer", "merge-sort", "complexity"],
    prompt: "Top-down merge sort on n elements with one shared buffer. What are its time and extra space?",
    choices: ["O(n log n) time; O(n) for the buffer plus O(log n) stack frames", "O(n log n) time; O(1) extra space", "O(n) time; O(n) extra space", "O(n^2) time in the worst case; O(log n) extra space"],
    answer: 0,
    explanation: "Each of the about log2 n levels of the recursion tree merges n elements in total. The merge writes into a buffer of size n, and the call stack is only as deep as the tree. Unlike quicksort, merge sort has no bad inputs: the split is always in the middle.",
  },
  {
    id: "r7-dc-merge-predict", kind: "predict", region: "R7", tags: ["divide-and-conquer", "merge-sort", "stability"],
    prompt: "Each value is tagged with the side it came from. What does this program print?",
    code: `#include <iostream>
#include <vector>

int main() {
    const std::vector<int> left{1, 4, 4, 9};
    const std::vector<int> right{2, 4, 7};
    std::size_t i = 0, j = 0;
    while (i < left.size() && j < right.size()) {
        if (left[i] <= right[j]) std::cout << left[i++] << "L ";
        else std::cout << right[j++] << "R ";
    }
    while (i < left.size()) std::cout << left[i++] << "L ";
    while (j < right.size()) std::cout << right[j++] << "R ";
    std::cout << '\\n';
}
`,
    explanation: "With `<=`, a tie is taken from the left first, so both left 4s come out before the right 4. That keeps equal values in their original order, which makes merge sort stable. After the right side runs out at 7, the leftover 9 from the left comes out last.",
  },
  {
    id: "r7-dc-inversions-trace", kind: "trace", region: "R7", tags: ["divide-and-conquer", "inversions", "trace"],
    prompt: "The merge adds `mid - i` whenever the right element is taken first. Type what the program prints.",
    code: `#include <iostream>
#include <vector>

long long sortCount(std::vector<int>& v, std::vector<int>& buf, int lo, int hi) {
    if (hi - lo <= 1) return 0;
    const int mid = lo + (hi - lo) / 2;
    long long count = sortCount(v, buf, lo, mid) + sortCount(v, buf, mid, hi);
    int i = lo, j = mid, out = lo;
    while (i < mid && j < hi) {
        if (v[i] <= v[j]) {
            buf[out++] = v[i++];
        } else {
            count += mid - i;
            buf[out++] = v[j++];
        }
    }
    while (i < mid) buf[out++] = v[i++];
    while (j < hi) buf[out++] = v[j++];
    for (int k = lo; k < hi; ++k) v[k] = buf[k];
    return count;
}

int main() {
    std::vector<int> v{4, 1, 3, 2, 5, 0};
    std::vector<int> buf(v.size());
    std::cout << sortCount(v, buf, 0, 6) << '\\n';
}
`,
    explanation: "The count is the number of pairs i < j with v[i] > v[j]. Count them by the larger element on the left: 4 beats 1, 3, 2 and 0 (4 pairs); 1 beats 0; 3 beats 2 and 0; 2 beats 0; 5 beats 0. That is 4 + 1 + 2 + 1 + 1 = 9, and the merge finds the same 9 in O(n log n).",
  },
  {
    id: "r7-dc-ties", kind: "mcq", region: "R7", tags: ["divide-and-conquer", "inversions", "bugs"],
    prompt: "In the inversion-counting merge, someone writes `if (v[i] < v[j])` instead of `if (v[i] <= v[j])`. What goes wrong?",
    choices: ["When the two fronts are equal, the right one is taken first and `mid - i` is added, so pairs of equal values are counted as inversions", "Nothing: the count is the same, only the order of equal elements changes", "The array is no longer sorted after the merge", "The function recurses forever on equal values"],
    answer: 0,
    explanation: "An inversion needs a[i] > a[j] strictly. On a tie the left element must leave first, so the right one is never credited for being 'smaller' than an equal value. On an input of n equal values the bug reports n(n - 1)/2 instead of 0.",
  },
  {
    id: "r7-dc-merge-parsons", kind: "parsons", region: "R7", tags: ["divide-and-conquer", "merge-sort", "parsons"],
    prompt: "Order the lines so the program merges two sorted vectors and prints `1 2 3 5 6 8 `.",
    lines: [
      "#include <iostream>",
      "#include <vector>",
      "int main() {",
      "    const std::vector<int> a{1, 3, 6}, b{2, 5, 8};",
      "    std::vector<int> out;",
      "    std::size_t i = 0, j = 0;",
      "    while (i < a.size() && j < b.size()) {",
      "        if (a[i] <= b[j]) out.push_back(a[i++]);",
      "        else out.push_back(b[j++]);",
      "    }",
      "    while (i < a.size()) out.push_back(a[i++]);",
      "    while (j < b.size()) out.push_back(b[j++]);",
      "    for (const int x : out) std::cout << x << ' ';",
      "    std::cout << '\\n';",
      "}",
    ],
    explanation: "The main loop runs while both sides have elements and always takes the smaller front. When one side runs out, the leftovers of the other are already sorted and larger, so they are copied over as they are.",
  },
  {
    id: "r7-dc-count-cloze", kind: "cloze", region: "R7", tags: ["divide-and-conquer", "inversions", "cloze"],
    prompt: "Fill the blanks so the merge counts crossing inversions (pairs with the larger value in the left half) and the program prints 6.",
    template: `#include <iostream>
#include <vector>

int main() {
    // Two sorted halves of one array: left = v[0..3), right = v[3..6).
    const std::vector<int> v{2, 5, 7, 1, 3, 6};
    const int mid = 3, hi = 6;
    int i = 0, j = mid;
    long long count = 0;
    while (i < mid && j < hi) {
        if (v[i] <= v[j]) {
            ++i;
        } else {
            count += ___;
            ++___;
        }
    }
    std::cout << count << '\\n';
}
`,
    blanks: [["mid - i"], ["j"]],
    explanation: "When the right front v[j] is smaller than the left front v[i], it is also smaller than every v[i..mid), because the left half is sorted. That adds mid - i pairs at once: 1 is beaten by 2, 5 and 7, 3 by 5 and 7, and 6 by 7, so 3 + 2 + 1 = 6.",
  },
  {
    id: "r7-dc-sort-error", kind: "compilerError", region: "R7", tags: ["sorting", "stl", "compiler-errors"],
    prompt: "This code does not compile with g++ in C++20 mode. What is the fix?",
    code: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{3, 1, 2};
    std::sort(v);
    std::cout << v.front() << '\\n';
}
`,
    choices: ["`std::sort` takes an iterator range: write `std::sort(v.begin(), v.end())`, or use `std::ranges::sort(v)`", "Add `#include <ranges>`, after which `std::sort(v)` works", "A `std::vector` cannot be sorted in place; copy it to an array first", "`std::sort` needs a comparator argument"],
    answer: 0,
    explanation: "The classic algorithms in `<algorithm>` take a pair of iterators. C++20 added range versions in the `std::ranges` namespace that accept the container itself. Including `<ranges>` does not add a container overload to `std::sort`.",
  },
  {
    id: "r7-dc-reverse-pairs", kind: "mcq", region: "R7", tags: ["divide-and-conquer", "reverse-pairs"],
    prompt: "Shattered Mirrors counts pairs i < j with a[i] > k * a[j]. Why does the reference count in a separate pass before merging, instead of inside the merge?",
    choices: ["The merge must order elements by value; the counting condition differs from that order when k > 1, so steering the merge by it leaves the range unsorted and breaks the counts above it", "A separate pass is faster than counting inside the merge", "Counting inside the merge cannot use `long long`", "Merging first would destroy the original indices"],
    answer: 0,
    explanation: "Both halves are sorted, so for each left element the right elements with k * a[j] < a[i] form a prefix whose end only moves forward: one O(n) two-pointer pass per level. Then an ordinary merge keeps the invariant that each finished range is sorted.",
  },
  {
    id: "r7-dc-census", kind: "mcq", region: "R7", tags: ["divide-and-conquer", "counting"],
    prompt: "Shadow Census needs, for every position, how many smaller values lie to its right. How does the merge-sort solution know whose count to increase?",
    choices: ["It sorts an array of original indices by value; when a left index leaves the merge, it adds the number of right elements already taken to that original index's count", "It sorts the values and adds to the count of the slot where each value ends up", "It runs a separate merge sort for every position", "It reads the counts from the final sorted order at the end"],
    answer: 0,
    explanation: "The right elements taken before a left element are exactly the right-half values smaller than it, and all of them were to its right in the input. Moving indices instead of values keeps track of which original position earns the credit. Crediting the slot instead is a classic wrong answer.",
  },
  {
    id: "r7-dc-partition-trace", kind: "trace", region: "R7", tags: ["quickselect", "partition", "trace"],
    prompt: "A three-way partition around the pivot 4. Type what the program prints: the array after the pass, then lt and gt.",
    code: `#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<int> v{4, 9, 1, 4, 7, 2, 4, 6};
    const int pivot = 4;
    int lt = 0, i = 0, gt = static_cast<int>(v.size()) - 1;
    while (i <= gt) {
        if (v[i] < pivot) std::swap(v[lt++], v[i++]);
        else if (v[i] > pivot) std::swap(v[i], v[gt--]);
        else ++i;
    }
    for (const int x : v) std::cout << x << ' ';
    std::cout << "| " << lt << ' ' << gt << '\\n';
}
`,
    explanation: "Smaller values are swapped to the front, larger values to the back, and equal values stay in the middle. The pass ends with v[0, lt) < 4, v[lt..gt] == 4 and v(gt, end) > 4. Quickselect then checks which block holds the target index; the values inside the outer blocks are not sorted.",
  },
  {
    id: "r7-dc-quickselect", kind: "multi", region: "R7", tags: ["quickselect", "complexity"],
    prompt: "Which statements about quickselect for the k-th largest element are true? Select all that apply.",
    choices: ["With a random pivot the expected time is O(n), because the kept side shrinks geometrically", "Its worst case is O(n log n), like merge sort", "A three-way partition keeps it fast when most values are equal", "`std::nth_element(v.begin(), v.begin() + (n - k), v.end())` leaves the k-th largest at index n - k", "It never reorders the input array"],
    answers: [0, 2, 3],
    explanation: "Expected O(n) comes from the series n + (3/4)n + ..., but a run of bad pivots gives O(n^2), so the worst case is quadratic. With many duplicates a two-way partition removes almost nothing per round; the three-way split finishes as soon as the target falls in the pivot block. Partitioning reorders the array in place, so copy it first if the caller needs the original.",
  },
  // ---- Fast power, modular arithmetic, the Master theorem
  {
    id: "r7-fp-signal", kind: "mcq", region: "R7", tags: ["fast-power", "recognition"],
    prompt: "A task asks for x^n modulo 1,000,000,007 with n up to 10^18. Which approach fits?",
    choices: ["Binary exponentiation: square for each halving of n and multiply in x for each set bit, O(log n) multiplications", "A loop that multiplies by x n times, reducing modulo the prime each time", "`std::pow(x, n)` followed by `% 1000000007`", "Precompute every power of x up to n in a vector"],
    answer: 0,
    explanation: "About 60 squarings cover any n below 2^60. A loop of 10^18 steps never finishes, a precomputed table cannot even be allocated, and `std::pow` works in double, which loses the exact integer long before the modulus is applied (and `%` does not compile on a double).",
  },
  {
    id: "r7-fp-two-calls", kind: "mcq", region: "R7", tags: ["fast-power", "complexity", "bugs"],
    prompt: "`if (e % 2 == 0) return power(b, e / 2) * power(b, e / 2);` gives the right answer. What is its running time in e?",
    choices: ["O(e): each level makes two calls on the same half, so the tree has between 2e and 4e nodes", "O(log e): the exponent halves at every level", "O(log^2 e): log e levels with log e work each", "O(e^2): every call recomputes all smaller powers"],
    answer: 0,
    explanation: "The recurrence is T(e) = 2T(e/2) + O(1). By the Master theorem (a = 2, b = 2, d = 0, so log_b a = 1 > d) that is O(e). Storing the half in a variable makes it T(e) = T(e/2) + O(1), which is O(log e).",
  },
  {
    id: "r7-fp-calls-trace", kind: "trace", region: "R7", tags: ["fast-power", "recursion", "trace"],
    prompt: "Type what the program prints: the result, then how many times `power` was called.",
    code: `#include <iostream>

int calls = 0;

long long power(long long b, long long e) {
    ++calls;
    if (e == 0) return 1;
    const long long half = power(b, e / 2);
    return e % 2 == 1 ? half * half * b : half * half;
}

int main() {
    const long long r = power(2, 20);
    std::cout << r << ' ' << calls << '\\n';
}
`,
    explanation: "The exponents visited are 20, 10, 5, 2, 1 and finally 0, the base case: 6 calls, which is floor(log2 20) + 2. The result is 2^20 = 1048576.",
  },
  {
    id: "r7-fp-mod-predict", kind: "predict", region: "R7", tags: ["modular-arithmetic", "operators"],
    prompt: "What does this program print?",
    code: `#include <iostream>

int main() {
    std::cout << -7 % 3 << ' ' << 7 % -3 << ' ' << (-7 % 3 + 3) % 3 << '\\n';
}
`,
    explanation: "Since C++11, integer division truncates toward zero and `a % b` has the sign of `a`, so -7 % 3 is -1 and 7 % -3 is 1. Adding the modulus and reducing again maps -1 to 2, the value a mathematician means by -7 mod 3.",
  },
  {
    id: "r7-fp-int-min", kind: "mcq", region: "R7", tags: ["fast-power", "overflow", "edge-cases"],
    prompt: "`int runeSurge(int base, int n)` handles a negative n with `if (n < 0) { n = -n; ... }`. What goes wrong when n = -2147483648?",
    choices: ["-n is 2^31, which does not fit in int: signed overflow is undefined behaviour, and in practice n stays negative", "Nothing: -n is 2147483648, a valid int", "The compiler rejects `-n` when n might be INT_MIN", "The result is correct but takes 2^31 steps"],
    answer: 0,
    explanation: "int holds -2^31 to 2^31 - 1, so the negation has no representable result. Copy n into a long long first, then negate the long long. The same trap is in `abs(n)` and `-n` anywhere an int can reach its minimum.",
  },
  {
    id: "r7-fp-overflow", kind: "mcq", region: "R7", tags: ["modular-arithmetic", "overflow"],
    prompt: "a and b are already reduced modulo 1,000,000,007. Why must `a * b % MOD` be computed in long long rather than int?",
    choices: ["The product can be close to 10^18, far above int's limit of about 2.1 * 10^9, and long long holds up to about 9.2 * 10^18", "The % operator only works on long long", "int multiplication is slower than long long", "MOD itself does not fit in an int"],
    answer: 0,
    explanation: "The modulus is about 10^9 and fits in an int, but the product of two reduced values does not: (10^9)^2 = 10^18. Reduce only after the product is safely in a 64-bit type. Converting the result back to int afterwards is fine, because it is below the modulus again.",
  },
  {
    id: "r7-fp-inverse", kind: "multi", region: "R7", tags: ["modular-arithmetic", "inverse"],
    prompt: "MOD = 1,000,000,007 is prime. Which statements about modular inverses are true? Select all that apply.",
    choices: ["For a not divisible by MOD, a^(MOD - 2) % MOD is the inverse of a", "To divide x by a modulo MOD, multiply x by the inverse of a", "Every integer a has an inverse modulo MOD, including a = 0", "If the modulus were not prime, Fermat's shortcut could fail; the extended Euclidean algorithm finds an inverse whenever gcd(a, m) = 1", "(x / a) % MOD always equals x * inverse(a) % MOD with C++ integer division"],
    answers: [0, 1, 3],
    explanation: "Fermat gives a^(p-1) = 1 (mod p), so a * a^(p-2) = 1. Zero (and every multiple of p) has no inverse. C++ `/` truncates, so (7 / 2) % MOD is 3, while 7 * inverse(2) % MOD is 500000007: the modular quotient is a different number unless the division is exact.",
  },
  {
    id: "r7-fp-iter-parsons", kind: "parsons", region: "R7", tags: ["fast-power", "parsons"],
    prompt: "Order the lines so the program computes 3^13 modulo 1000 by binary exponentiation and prints 323.",
    lines: [
      "#include <iostream>",
      "int main() {",
      "    long long base = 3, e = 13, result = 1;",
      "    const long long mod = 1000;",
      "    while (e > 0) {",
      "        if (e & 1) result = result * base % mod;",
      "        base = base * base % mod;",
      "        e >>= 1;",
      "    }",
      "    std::cout << result << '\\n';",
      "}",
    ],
    explanation: "Check the lowest bit, multiply in the current base if it is set, then square the base and shift e. The squaring must come after the check, so that `base` is b^(2^k) when bit k is tested. 3^13 = 1594323, which ends in 323.",
  },
  {
    id: "r7-fp-half-cloze", kind: "cloze", region: "R7", tags: ["fast-power", "recursion", "cloze"],
    prompt: "Fill the blanks so `power` makes one recursive call per level and the program prints 1594323.",
    template: `#include <iostream>

long long power(long long b, long long e) {
    if (e == 0) return ___;
    const long long half = power(b, ___);
    const long long square = half * half;
    return e % 2 == 1 ? square * b : square;
}

int main() {
    std::cout << power(3, 13) << '\\n';
}
`,
    blanks: [["1"], ["e / 2", "e/2", "e >> 1", "e>>1"]],
    explanation: "b^0 is 1, the base case. Rounding e/2 down is what the odd branch fixes: for e = 13 the half is 3^6, squared to 3^12, then times 3. The exponents visited are 13, 6, 3, 1, 0.",
  },
  {
    id: "r7-fp-narrow-error", kind: "compilerError", region: "R7", tags: ["modular-arithmetic", "compiler-errors"],
    prompt: "This code does not compile. What is the cause?",
    code: `#include <iostream>

int main() {
    constexpr long long MOD{1e9 + 7};
    std::cout << 5 * 7 % MOD << '\\n';
}
`,
    choices: ["`1e9 + 7` is a double, and brace initialisation of an integer from a double is a narrowing conversion", "A constexpr variable cannot use braces", "`MOD` must be declared outside main", "`%` cannot take a constexpr operand"],
    answer: 0,
    explanation: "Floating literals such as `1e9` have type double. Braces forbid narrowing, and double to integer always counts as narrowing, even for a constant whose value is a whole number. Write the integer literal `1'000'000'007LL` instead.",
  },
  {
    id: "r7-fp-master-case", kind: "mcq", region: "R7", tags: ["master-theorem", "complexity"],
    prompt: "An algorithm makes 3 recursive calls on inputs of half the size and does O(n) work to combine them. What is its running time?",
    choices: ["O(n^(log2 3)), about O(n^1.585): log_2 3 > 1, so the leaves dominate", "O(n log n): halving with linear combine work is always n log n", "O(n): the combine work is linear", "O(3^n): three calls per level"],
    answer: 0,
    explanation: "T(n) = 3T(n/2) + O(n): a = 3, b = 2, d = 1, and log_2 3 is about 1.585 > d. Level i does n (3/2)^i work, a growing series, so the n^(log2 3) leaves dominate. This is Karatsuba's recurrence. With 2 calls instead of 3 it would be the balanced case, O(n log n).",
  },
  {
    id: "r7-fp-master-limits", kind: "mcq", region: "R7", tags: ["master-theorem", "complexity"],
    prompt: "Which recurrence can the Master theorem NOT be applied to directly?",
    choices: ["T(n) = T(n - 1) + O(n), quicksort's worst case", "T(n) = 2T(n/2) + O(n), merge sort", "T(n) = T(n/2) + O(1), binary search", "T(n) = 4T(n/2) + O(n^2)"],
    answer: 0,
    explanation: "The theorem needs subproblems of size n/b for a constant b > 1. Subtracting 1 gives n levels with n, n - 1, ..., 1 work: a sum of O(n^2). The others fit: merge sort and 4T(n/2) + n^2 are balanced cases (O(n log n) and O(n^2 log n)), and binary search is O(log n).",
  },
];
