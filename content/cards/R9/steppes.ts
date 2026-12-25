import type { Card } from "@/lib/cards/types";

/** R9 Sorting Steppes cards. Predict, trace, parsons, cloze and compiler-error results are computed by g++ (content/cards/generated.json). */
export const r9Cards: Card[] = [
  // ---- Elementary sorts, stability, the comparison lower bound
  {
    id: "r9-el-signal", kind: "mcq", region: "R9", tags: ["sorting", "insertion-sort", "recognition"],
    prompt: "A log of a million entries is almost in time order: every entry is at most 3 places from where it belongs. Which simple sort is a good fit, and why?",
    choices: [
      "Selection sort, because it makes at most n - 1 swaps",
      "Insertion sort, because it does one shift per inversion, and here each entry has at most a handful",
      "Bubble sort, because it always finishes in one pass on nearly sorted data",
      "None of the simple sorts: they all take O(n^2) on any input",
    ],
    answer: 1,
    explanation: "Insertion sort costs O(n + inversions). With every entry at most k places out, each shifts past at most 2k others, so the total is O(nk): linear for k = 3. Selection sort makes n(n - 1)/2 comparisons whatever the input. Bubble sort needs more than one pass as soon as anything is out of place, because it must also see a pass without swaps.",
  },
  {
    id: "r9-el-invariants", kind: "multi", region: "R9", tags: ["sorting", "invariants"],
    prompt: "Which promises are true for every input? Select all that apply.",
    choices: [
      "Once insertion sort has handled i elements, the first i places hold the i smallest values of the whole array",
      "After i rounds of selection sort, the first i places hold the i smallest values, and they never move again",
      "Once insertion sort has handled i elements, the first i places hold the values that started there, in sorted order",
      "Selection sort makes fewer comparisons when the input is already sorted",
      "After k passes of bubble sort (moving large values right), the last k places are final",
    ],
    answers: [1, 2, 4],
    explanation: "Insertion sort's prefix is sorted but not final: a small value may still arrive and push everything along. Selection sort's prefix is final, and so is bubble sort's suffix. Selection sort always scans the whole unsorted part to find its minimum, so its comparison count does not depend on the input.",
  },
  {
    id: "r9-el-shifts-trace", kind: "trace", region: "R9", tags: ["sorting", "insertion-sort", "inversions", "trace"],
    prompt: "This insertion sort counts its shifts. Type what the program prints.",
    code: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> a{3, 1, 4, 1, 5, 9, 2, 6};
    int shifts = 0;
    for (int i = 1; i < static_cast<int>(a.size()); ++i) {
        int x = a[i], j = i;
        while (j > 0 && a[j - 1] > x) {
            a[j] = a[j - 1];
            --j;
            ++shifts;
        }
        a[j] = x;
    }
    std::cout << shifts << '\\n';
}
`,
    explanation: "Each shift fixes one inversion, so count the pairs where a bigger value stands before a smaller one. The 3 stands before 1, 1 and 2 (three pairs), the 4 before 1 and 2 (two), the 5 before 2 (one), and the 9 before 2 and 6 (two): 8 in total. You never need to simulate the array.",
  },
  {
    id: "r9-el-passes-predict", kind: "predict", region: "R9", tags: ["sorting", "bubble-sort", "trace"],
    prompt: "Bubble sort that stops after a pass without swaps. How many passes does it make on each input?",
    code: `#include <iostream>
#include <utility>
#include <vector>

int passes(std::vector<int> a) {
    int count = 0;
    bool swapped = true;
    while (swapped) {
        swapped = false;
        ++count;
        for (size_t j = 1; j < a.size(); ++j)
            if (a[j - 1] > a[j]) { std::swap(a[j - 1], a[j]); swapped = true; }
    }
    return count;
}

int main() {
    std::cout << passes({1, 2, 3, 4}) << ' ' << passes({4, 1, 2, 3}) << ' ' << passes({2, 3, 4, 1}) << '\\n';
}
`,
    explanation: "Sorted input still needs one pass to notice that nothing moves. In `{4, 1, 2, 3}` the large value rides all the way right in one pass, plus one quiet pass. In `{2, 3, 4, 1}` the small value moves left only one place per pass, so it takes three passes plus the quiet one. One misplaced element can cost bubble sort O(n^2).",
  },
  {
    id: "r9-el-insertion-parsons", kind: "parsons", region: "R9", tags: ["sorting", "insertion-sort", "parsons"],
    prompt: "Order the lines so the program runs an insertion sort and prints `1 2 4 5`.",
    lines: [
      "#include <iostream>",
      "int main() {",
      "    int a[] = {5, 2, 4, 1};",
      "    for (int i = 1; i < 4; ++i) {",
      "        int x = a[i], j = i;",
      "        while (j > 0 && a[j - 1] > x) {",
      "            a[j] = a[j - 1];",
      "            --j;",
      "        }",
      "        a[j] = x;",
      "    }",
      "    for (int v : a) std::cout << v << ' ';",
      "}",
    ],
    explanation: "Save the new value, slide every strictly bigger value one place right, then drop the saved value into the gap. The shift must come before `--j`, and `j > 0` must be checked before `a[j - 1]` is read.",
  },
  {
    id: "r9-el-const-error", kind: "compilerError", region: "R9", tags: ["sorting", "insertion-sort", "const", "compiler-errors"],
    prompt: "This insertion sort does not compile. What is the cause?",
    code: `#include <iostream>
#include <vector>

void insertionSort(const std::vector<int>& a) {
    for (int i = 1; i < static_cast<int>(a.size()); ++i) {
        int x = a[i], j = i;
        for (; j > 0 && a[j - 1] > x; --j) a[j] = a[j - 1];
        a[j] = x;
    }
}

int main() {
    std::vector<int> v{3, 1, 2};
    insertionSort(v);
    std::cout << v[0] << '\\n';
}
`,
    choices: [
      "`v` must be declared `const` before it can be passed to a `const` reference",
      "`x` and `j` cannot be declared in one statement",
      "The parameter is a `const` reference, so its elements are read-only. Take `std::vector<int>& a` to sort in place",
      "The inner `for` loop needs an initialiser",
    ],
    answer: 2,
    explanation: "Through a `const` reference, `a[j]` is a `const int&`, and assigning to it is an error. An in-place sort has to take a non-const reference. Taking the vector by value would also compile, but it would sort a copy and leave `v` as it was.",
  },
  {
    id: "r9-el-unstable-predict", kind: "predict", region: "R9", tags: ["sorting", "selection-sort", "stability"],
    prompt: "Selection sort on pairs, comparing only the number. The program prints the letters. What does it print?",
    code: `#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<std::pair<int, char>> v{{5, 'a'}, {5, 'b'}, {2, 'c'}, {7, 'd'}};
    for (size_t i = 0; i < v.size(); ++i) {
        size_t best = i;
        for (size_t j = i + 1; j < v.size(); ++j)
            if (v[j].first < v[best].first) best = j;
        std::swap(v[i], v[best]);
    }
    for (const auto& [key, letter] : v) std::cout << letter;
    std::cout << '\\n';
}
`,
    explanation: "Round 0 swaps `{2, 'c'}` with `{5, 'a'}`, so a lands behind b. After that nothing is out of order: 5b, 5a and 7d stay put. The keys are sorted, but the two 5s have changed places, so selection sort is not stable.",
  },
  {
    id: "r9-el-ties", kind: "mcq", region: "R9", tags: ["sorting", "stability", "stl", "bugs"],
    prompt: "A leaderboard starts in sign-up order and is sorted by score with `std::sort`. Players with equal scores must stay in sign-up order. The 10-row test passes, but with 5,000 rows some ties are shuffled. What is the right fix?",
    choices: [
      "Change the comparator from `>` to `>=` so that ties count as ordered",
      "Call `std::sort` twice, so the second pass repairs the ties",
      "Nothing is wrong with the sort: 5,000 rows must contain corrupt data",
      "Use `std::stable_sort`, or compare sign-up numbers when the scores are equal",
    ],
    answer: 3,
    explanation: "`std::sort` never promises to keep ties in order. Small inputs hide this because common libraries hand short ranges to insertion sort, which is stable. A `>=` comparator is not a strict ordering (it says an element comes before itself), so the behaviour becomes undefined. A second `std::sort` gives no promise either.",
  },
  {
    id: "r9-el-two-pass-cloze", kind: "cloze", region: "R9", tags: ["sorting", "stability", "comparators", "cloze"],
    prompt: "Sort by clan (A to Z), and within a clan by height, tallest first, using two passes. Fill the blanks so the result is guaranteed, not lucky. It prints `A9 A4 B7 B2`.",
    template: `#include <algorithm>
#include <iostream>
#include <vector>

struct Marcher { char clan; int height; };

int main() {
    std::vector<Marcher> v{{'B', 2}, {'A', 4}, {'B', 7}, {'A', 9}};
    std::sort(v.begin(), v.end(),
              [](const Marcher& a, const Marcher& b) { return ___; });
    std::___(v.begin(), v.end(),
              [](const Marcher& a, const Marcher& b) { return ___; });
    for (const auto& m : v) std::cout << m.clan << m.height << ' ';
    std::cout << '\\n';
}
`,
    blanks: [["a.height > b.height", "b.height < a.height"], ["stable_sort"], ["a.clan < b.clan", "b.clan > a.clan"]],
    explanation: "Sort by the least important field first and the most important last. The last pass must be `stable_sort`, because marchers of one clan are ties there and have to keep the height order from the first pass. Plain `sort` would print the same thing for four marchers, but nothing guarantees it. One comparator that checks clan and then height does the job in a single pass.",
  },
  {
    id: "r9-el-five-items", kind: "mcq", region: "R9", tags: ["sorting", "lower-bound", "complexity"],
    prompt: "A sort may only compare pairs of elements. What is the fewest comparisons that could be enough for 5 distinct values in the worst case, according to the counting argument?",
    choices: [
      "7, because 5! = 120 orders must be told apart and 2^6 = 64 is too few, while 2^7 = 128 is enough",
      "4, because each new element needs one comparison",
      "10, because every pair has to be compared",
      "5, because log2(5) rounds up to 3 and a sort needs at least n comparisons",
    ],
    answer: 0,
    explanation: "Six yes/no answers give at most 64 different outcomes, so two of the 120 orders would look the same and one would be sorted wrongly. The argument shows that 7 are needed; a careful method does manage it with 7. Four comparisons can confirm that a sorted array is sorted, but cannot sort every order.",
  },
  {
    id: "r9-el-counting-limit", kind: "mcq", region: "R9", tags: ["sorting", "lower-bound", "counting-sort"],
    prompt: "Counting sort orders n exam marks between 0 and 100 in O(n) time. Why does this not break the Ω(n log n) limit?",
    choices: [
      "The limit applies only when n is larger than the range of keys",
      "The limit counts swaps, and counting sort does not swap",
      "The limit covers sorts that learn only by comparing elements. Counting sort uses each mark as an array index and never compares two marks",
      "Counting sort is really O(n log n) once you count the time to build the table",
    ],
    answer: 2,
    explanation: "A comparison has two outcomes, which is where log2(n!) comes from. Indexing into a table has as many outcomes as there are keys, so the argument does not apply. The price is a condition on the keys: the time is O(n + range), which is only useful when the range is small.",
  },
  {
    id: "r9-el-magic-queue", kind: "mcq", region: "R9", tags: ["sorting", "lower-bound", "heap", "reasoning"],
    prompt: "A colleague claims a priority queue that only compares keys and does both `push` and `pop_min` in O(1) worst case. What is the quickest way to respond?",
    choices: [
      "It is plausible: a Fibonacci heap already does this",
      "It cannot exist: n pushes and then n pops would sort n keys in O(n) comparisons, below the Ω(n log n) limit",
      "It cannot exist, because any heap needs O(n) time to be built",
      "It is fine as long as the keys are distinct",
    ],
    answer: 1,
    explanation: "This is a reduction: if the queue existed, it would give a comparison sort that beats the limit. So push and pop_min cannot both be O(1). A Fibonacci heap has O(1) push but pays O(log n) amortised for pop_min. Building a binary heap from n known keys does take O(n), which breaks no rule, because the pops still pay the log.",
  },
];
