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
];
