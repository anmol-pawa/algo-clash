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
  // ---- Quicksort, heap sort, counting/radix/bucket sorts
  {
    id: "r9-fs-signal", kind: "mcq", region: "R9", tags: ["sorting", "heap-sort", "recognition"],
    prompt: "A device must sort sensor readings (arbitrary doubles) in place. It has only O(1) spare memory, and a slow worst case is not acceptable. Which sort fits?",
    choices: [
      "Merge sort, because it is O(n log n) in every case",
      "Quicksort with a random pivot, because its expected time is O(n log n)",
      "Counting sort, because it avoids comparisons",
      "Heap sort, because it is O(n log n) in every case and works inside the array",
    ],
    answer: 3,
    explanation: "Two conditions decide it. Merge sort has the time guarantee, but the usual array version needs an O(n) buffer. Quicksort needs little memory, but its O(n^2) case remains possible, and its recursion takes O(log n) stack. Counting sort needs integer keys from a small range. Heap sort meets both conditions; what it gives up is stability and some speed on average.",
  },
  {
    id: "r9-fs-lomuto-trace", kind: "trace", region: "R9", tags: ["sorting", "quicksort", "partition", "trace"],
    prompt: "One Lomuto partition with the last value as pivot. Type what the program prints: the array, then the pivot's index.",
    code: `#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<int> v{6, 2, 8, 3, 9, 5};
    int hi = static_cast<int>(v.size()) - 1, border = 0;
    for (int i = 0; i < hi; ++i)
        if (v[i] < v[hi]) std::swap(v[i], v[border++]);
    std::swap(v[border], v[hi]);
    for (int x : v) std::cout << x << ' ';
    std::cout << border << '\\n';
}
`,
    explanation: "Only 2 and 3 are smaller than the pivot 5. The 2 trades places with the 6 at index 0, giving 2 6 8 3 9 5. The 3 trades with the 6 at index 1, giving 2 3 8 6 9 5. Last, the pivot trades with the 8 at the border: 2 3 5 6 9 8, with the pivot at index 2. The larger side is not sorted yet, only separated.",
  },
  {
    id: "r9-fs-hoare-ranges", kind: "mcq", region: "R9", tags: ["sorting", "quicksort", "partition", "bugs"],
    prompt: "A Hoare partition returns the index `j` where the right finger stopped. Which recursive calls are correct?",
    choices: [
      "`[lo, j]` and `[j + 1, hi]`, because `j` is a cut and the value there may still have to move",
      "`[lo, j - 1]` and `[j + 1, hi]`, because the pivot is at `j` in its final place",
      "`[lo, j - 1]` and `[j, hi]`, because the value at `j` belongs to the larger side",
      "`[lo, hi - 1]` and `[j, hi]`, because the two sides must overlap by one value",
    ],
    answer: 0,
    explanation: "Hoare only promises that nothing in `[lo, j]` is larger than the pivot and nothing in `[j + 1, hi]` is smaller. The pivot itself may be anywhere on its side, so skipping index `j` can leave a value unsorted. Skipping the returned index is right for Lomuto, which does put the pivot in its final place.",
  },
  {
    id: "r9-fs-equal-predict", kind: "predict", region: "R9", tags: ["sorting", "quicksort", "duplicates", "complexity"],
    prompt: "This quicksort uses a Lomuto partition and counts its comparisons. What does it print for six equal values, and then for six other values?",
    code: `#include <iostream>
#include <utility>
#include <vector>

int compares = 0;

void quickSort(std::vector<int>& v, int lo, int hi) {
    if (lo >= hi) return;
    int border = lo;
    for (int i = lo; i < hi; ++i) {
        ++compares;
        if (v[i] < v[hi]) std::swap(v[i], v[border++]);
    }
    std::swap(v[border], v[hi]);
    quickSort(v, lo, border - 1);
    quickSort(v, border + 1, hi);
}

int main() {
    std::vector<int> equal{4, 4, 4, 4, 4, 4}, mixed{1, 3, 2, 6, 5, 4};
    quickSort(equal, 0, 5);
    std::cout << compares << ' ';
    compares = 0;
    quickSort(mixed, 0, 5);
    std::cout << compares << '\\n';
}
`,
    explanation: "With equal values nothing is smaller than the pivot, so the left side is always empty and each call removes one value: 5 + 4 + 3 + 2 + 1 = 15. In the second array the pivot 4 splits off three smaller and two larger values: 5 comparisons, then 2 for `{1, 3, 2}` (its pivot 2 splits evenly) and 1 for the pair, 8 in total. A random pivot would not help the equal array; a three-way partition would.",
  },
  {
    id: "r9-fs-pivots", kind: "multi", region: "R9", tags: ["sorting", "quicksort", "complexity"],
    prompt: "Which statements about quicksort are true? Select all that apply.",
    choices: [
      "With the last value as pivot, an array that is already sorted takes O(n^2) time",
      "A random pivot makes the worst case O(n log n)",
      "With a random pivot and distinct values, the expected time is O(n log n) for every starting order",
      "Recursing into the smaller side and looping over the larger one keeps the stack at O(log n)",
      "The usual in-place version is stable",
    ],
    answers: [0, 2, 3],
    explanation: "On sorted input the last value is always the largest, so each partition removes one element. Randomness changes who controls the bad case (luck, not the input), but O(n^2) stays possible. Always recursing into the smaller side at least halves the range per call, which limits the depth and not the time. Partition swaps over long distances, so ties can change places.",
  },
  {
    id: "r9-fs-seed-error", kind: "compilerError", region: "R9", tags: ["sorting", "quicksort", "random", "compiler-errors"],
    prompt: "This random pivot helper does not compile. What is the cause?",
    code: `#include <iostream>
#include <random>

int randomIndex(int lo, int hi) {
    static std::random_device device;
    static std::mt19937 rng(device);
    return std::uniform_int_distribution<int>(lo, hi)(rng);
}

int main() {
    int p = randomIndex(3, 9);
    std::cout << (3 <= p && p <= 9) << '\\n';
}
`,
    choices: [
      "`static` variables cannot be objects with constructors",
      "`std::mt19937` needs a number as its seed. Call the device to get one: `rng(device())`",
      "`std::uniform_int_distribution` must be a named variable before it can be called",
      "`std::random_device` is declared in `<cstdlib>`, which is not included",
    ],
    answer: 1,
    explanation: "`device` is the object and `device()` draws a number from it. The generator can be seeded with a number, not with the device itself. `static` is right here: the generator is built once and then keeps moving. Building a new one in every call would be slow, and with a fixed seed it would return the same first draw each time.",
  },
  {
    id: "r9-fs-three-way-cloze", kind: "cloze", region: "R9", tags: ["sorting", "quicksort", "partition", "duplicates", "cloze"],
    prompt: "Fill the blanks of this three-way partition around 5, so that it prints `2 1 5 5 5 9 7`.",
    template: `#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<int> v{5, 7, 2, 5, 9, 1, 5};
    const int pivot = 5;
    int lt = 0, i = 0, gt = static_cast<int>(v.size()) - 1;
    while (___) {
        if (v[i] < pivot) std::swap(v[lt++], v[___]);
        else if (v[i] > pivot) std::swap(v[i], v[___]);
        else ++i;
    }
    for (int x : v) std::cout << x << ' ';
    std::cout << '\\n';
}
`,
    blanks: [["i <= gt", "gt >= i"], ["i++"], ["gt--"]],
    explanation: "Positions `i` to `gt` have not been looked at, so the loop runs while that range is not empty, and that includes `i == gt`. A value swapped in from `lt` was already scanned, so `i` moves on. A value swapped in from `gt` is new, so only `gt` moves and the same `i` is checked again.",
  },
  {
    id: "r9-fs-heapify-trace", kind: "trace", region: "R9", tags: ["sorting", "heap-sort", "heap", "trace"],
    prompt: "This program builds a max-heap from the bottom up. Type the array it prints.",
    code: `#include <iostream>
#include <utility>
#include <vector>

int main() {
    std::vector<int> v{2, 7, 4, 9, 1, 8};
    const int n = static_cast<int>(v.size());
    for (int start = n / 2 - 1; start >= 0; --start) {
        int i = start;
        while (2 * i + 1 < n) {
            int child = 2 * i + 1;
            if (child + 1 < n && v[child + 1] > v[child]) ++child;
            if (v[i] >= v[child]) break;
            std::swap(v[i], v[child]);
            i = child;
        }
    }
    for (int x : v) std::cout << x << ' ';
    std::cout << '\\n';
}
`,
    explanation: "Index 2 holds 4 with the single child 8: swap, giving 2 7 8 9 1 4. Index 1 holds 7 with children 9 and 1: swap with 9, giving 2 9 8 7 1 4. Index 0 holds 2 with children 9 and 8: swap with 9, and then the 2 at index 1 has children 7 and 1 and swaps with 7. The result is 9 7 8 2 1 4, a heap but not a sorted array.",
  },
  {
    id: "r9-fs-build-cost", kind: "mcq", region: "R9", tags: ["sorting", "heap-sort", "heap", "complexity"],
    prompt: "Building a heap from the bottom up calls `siftDown` about n/2 times, and one call can take log n steps. Why is the total still O(n)?",
    choices: [
      "Because `siftDown` is O(1) amortised over any sequence of calls",
      "Because the array is almost a heap before the first call",
      "Because most nodes are near the bottom and can sink only a few levels; the sum of all the heights is less than n",
      "It is not: building a heap takes O(n log n), like the rest of heap sort",
    ],
    answer: 2,
    explanation: "About n/4 nodes can sink one level, n/8 two levels, n/16 three, and so on. That series stays below n. Multiplying the number of calls by the worst single call gives a true upper bound, but a loose one. The second phase of heap sort is different: there almost every sink starts at the root, so it does cost O(n log n).",
  },
  {
    id: "r9-fs-counting-parsons", kind: "parsons", region: "R9", tags: ["sorting", "counting-sort", "prefix-sums", "parsons"],
    prompt: "Order the lines into a stable counting sort for the keys 0 to 2. It prints `0 1 2 2`.",
    lines: [
      "#include <iostream>",
      "int main() {",
      "    int a[] = {2, 0, 2, 1}, sorted[4], next[4] = {};",
      "    for (int x : a) ++next[x + 1];",
      "    for (int k = 1; k < 4; ++k) next[k] += next[k - 1];",
      "    for (int x : a) sorted[next[x]++] = x;",
      "    for (int x : sorted) std::cout << x << ' ';",
      "}",
    ],
    explanation: "Count, add up, place. Counting into slot `x + 1` means that after the running sum `next[k]` is the number of keys below k, which is where the first k belongs. Each placement moves that position on by one, so equal keys keep their arrival order.",
  },
  {
    id: "r9-fs-radix-predict", kind: "predict", region: "R9", tags: ["sorting", "radix-sort", "stability", "trace"],
    prompt: "Radix sort prints the array after each pass: first by the units, then by the tens. What are the two lines?",
    code: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> v{42, 31, 12, 41, 32, 11};
    for (int power : {1, 10}) {
        std::stable_sort(v.begin(), v.end(), [power](int a, int b) {
            return a / power % 10 < b / power % 10;
        });
        for (int x : v) std::cout << x << ' ';
        std::cout << '\\n';
    }
}
`,
    explanation: "The first pass looks only at the units: the numbers ending in 1 come first in arrival order (31 41 11), then those ending in 2 (42 12 32). The second pass groups by tens, and within each group the units are already in order from the first pass: 11 12 31 32 41 42. Without a stable second pass, 12 could land before 11.",
  },
  {
    id: "r9-fs-radix-negative", kind: "mcq", region: "R9", tags: ["sorting", "radix-sort", "bugs"],
    prompt: "A radix sort on `int` keys takes the digits with shifts and masks from the raw 32-bit pattern. The non-negative numbers come out right, but every negative number lands after them. What is the smallest correct fix?",
    choices: [
      "Run the passes from the most significant digit to the least significant one",
      "Flip the sign bit of the key before taking digits, so that the negative numbers get the smaller patterns",
      "Use a smaller digit size, so that the sign fits in a pass of its own",
      "Sort by absolute value, which puts each negative number next to its positive twin",
    ],
    answer: 1,
    explanation: "In two's complement the negative numbers have the top bit set, so read as unsigned patterns they are the largest. Within the negatives the order is already right. Flipping the top bit swaps the two halves and changes nothing else. The digit size and the direction of the passes do not change what the top bit means.",
  },
  // ---- Comparators and sorting as preprocessing
  {
    id: "r9-cmp-signal", kind: "mcq", region: "R9", tags: ["sorting", "intervals", "recognition"],
    prompt: "You get up to 200,000 bookings (start, end) in no particular order and must say whether any two overlap. What is the best first move?",
    choices: [
      "Compare every booking with every other one",
      "Put all bookings in a hash map keyed by start time",
      "Sort by start time, then compare each booking with the one before it",
      "Sort by length, so that the short bookings are checked first",
    ],
    answer: 2,
    explanation: "After sorting by start, if any two bookings overlap, then some two neighbours do. One O(n) sweep after an O(n log n) sort is enough. Comparing all pairs means about 2 * 10^10 checks. A hash map finds equal start times, not overlaps, and an order by length says nothing about who is on the road at the same time.",
  },
  {
    id: "r9-cmp-valid", kind: "multi", region: "R9", tags: ["sorting", "comparators", "strict-weak-ordering"],
    prompt: "Which of these may be returned by a comparator `(a, b)` for `std::sort` on pairs of ints? Select all that are legal.",
    choices: [
      "`a.first < b.first`",
      "`a.first <= b.first`",
      "`a.second > b.second`",
      "`a.first < b.first || a.second < b.second`",
      "`a.first != b.first ? a.first < b.first : a.second > b.second`",
    ],
    answers: [0, 2, 4],
    explanation: "Comparing one field is legal: pairs with the same field are ties. The conditional one is a proper two-level order with the second level reversed. With `<=`, an element comes before itself. The version with `||` puts (0, 1) before (1, 0) and also (1, 0) before (0, 1).",
  },
  {
    id: "r9-cmp-crash", kind: "mcq", region: "R9", tags: ["sorting", "comparators", "bugs"],
    prompt: "A solution sorts scores with `[](int a, int b) { return a >= b; }`. It passes the samples, then crashes on a hidden test with 100,000 equal scores. Why?",
    choices: [
      "Sorting equal values takes O(n^2) time, so the judge stops the program",
      "The lambda should take its parameters by reference",
      "Descending order needs `rbegin()` and `rend()`",
      "The comparator says that equal elements come before each other, so a scan inside `sort` can run past the end of the array",
    ],
    answer: 3,
    explanation: "`sort` relies on `comp(x, x)` being false. Its inner loops use that instead of a bounds check, so a comparator that is true for equal values can send them outside the array. That is undefined behaviour, and small tests often hide it. Write `a > b`.",
  },
  {
    id: "r9-cmp-member-error", kind: "compilerError", region: "R9", tags: ["sorting", "comparators", "compiler-errors"],
    prompt: "This class does not compile. What is the cause?",
    code: `#include <algorithm>
#include <iostream>
#include <vector>

class Solution {
public:
    bool larger(int a, int b) { return a > b; }

    int second(std::vector<int> v) {
        std::sort(v.begin(), v.end(), larger);
        return v[1];
    }
};

int main() {
    std::cout << Solution().second({4, 9, 7}) << '\\n';
}
`,
    choices: [
      "`larger` is a non-static member function, so it needs an object to be called on. Make it `static` or use a lambda",
      "`larger` must be written after `second`",
      "A comparator has to return `int`, not `bool`",
      "`std::sort` cannot sort a vector that was passed by value",
    ],
    answer: 0,
    explanation: "A non-static member function has a hidden `this` parameter, so it cannot be used as a plain function of two ints. A `static` member function or a function outside the class has no `this`. A lambda such as `[](int a, int b) { return a > b; }` is the usual choice.",
  },
  {
    id: "r9-cmp-tie-cloze", kind: "cloze", region: "R9", tags: ["sorting", "comparators", "cloze"],
    prompt: "Highest score first; equal scores by name, A to Z. Fill the blanks so that it prints `Bo Ada Cy`.",
    template: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

struct Player { std::string name; int score; };

int main() {
    std::vector<Player> v{{"Cy", 4}, {"Bo", 9}, {"Ada", 4}};
    std::sort(v.begin(), v.end(), [](const Player& a, const Player& b) {
        if (a.score ___ b.score) return ___;
        return ___;
    });
    for (const auto& p : v) std::cout << p.name << ' ';
    std::cout << '\\n';
}
`,
    blanks: [["!="], ["a.score > b.score", "b.score < a.score"], ["a.name < b.name", "b.name > a.name"]],
    explanation: "Decide on the first level where the two players differ. If the scores differ, the higher one goes first. Only when they are equal does the name decide. For two identical players the last line returns `false`, as it must.",
  },
  {
    id: "r9-cmp-index-trace", kind: "trace", region: "R9", tags: ["sorting", "comparators", "trace"],
    prompt: "This program sorts positions, not values. Type what it prints.",
    code: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    const std::vector<int> v{30, 10, 40, 20};
    std::vector<int> order{0, 1, 2, 3};
    std::sort(order.begin(), order.end(), [&v](int i, int j) { return v[i] < v[j]; });
    for (int i : order) std::cout << i << ' ';
    std::cout << '\\n';
}
`,
    explanation: "The elements being sorted are the positions, and the comparator looks up their values. The smallest value, 10, is at position 1, then 20 at 3, 30 at 0 and 40 at 2. The vector `v` never changes, so the original positions are not lost.",
  },
  {
    id: "r9-cmp-set-predict", kind: "predict", region: "R9", tags: ["comparators", "set", "strict-weak-ordering"],
    prompt: "A set of words with a comparator that looks only at the length. What does the program print?",
    code: `#include <iostream>
#include <set>
#include <string>

struct Shorter {
    bool operator()(const std::string& a, const std::string& b) const { return a.size() < b.size(); }
};

int main() {
    std::set<std::string, Shorter> words;
    for (const char* w : {"tent", "ox", "goat", "camel", "by"}) words.insert(w);
    for (const auto& w : words) std::cout << w << ' ';
    std::cout << words.size() << '\\n';
}
`,
    explanation: "A set treats two keys as the same when neither comes before the other. Words of equal length tie, so `goat` counts as a duplicate of `tent`, and `by` as a duplicate of `ox`. The first one inserted stays. Compare the words themselves as a second level to keep them all.",
  },
  {
    id: "r9-cmp-heap-predict", kind: "predict", region: "R9", tags: ["comparators", "priority-queue"],
    prompt: "The same comparator is used for a sort and for a priority queue. What does the program print?",
    code: `#include <algorithm>
#include <functional>
#include <iostream>
#include <queue>
#include <vector>

int main() {
    std::vector<int> v{5, 8, 2};
    std::priority_queue<int, std::vector<int>, std::greater<int>> pq(v.begin(), v.end());
    std::sort(v.begin(), v.end(), std::greater<int>());
    std::cout << v.front() << ' ' << pq.top() << '\\n';
}
`,
    explanation: "`greater` sorts from large to small, so the vector starts with 8. A priority queue has on top the element that would come last in that order, which is 2. That is why `greater` gives a min-heap.",
  },
  {
    id: "r9-cmp-pairwise", kind: "mcq", region: "R9", tags: ["sorting", "comparators", "greedy", "exchange-argument"],
    prompt: "Plates must be ordered so that, read as one number, they are as large as possible. You sort with \"a goes first if the text a + b is larger than b + a\". Which argument shows that the sorted order is the best one?",
    choices: [
      "The rule is a comparison, and every comparison gives the best order",
      "If two neighbours are in the wrong order, swapping them makes the number larger and leaves the rest as it was",
      "Larger numbers always go first, so the largest digit is in front",
      "All orders give a number of the same length, so it does not matter which one is chosen",
    ],
    answer: 1,
    explanation: "This is an exchange argument: any order with a wrong pair of neighbours can be improved, so the best order has none. It also needs the rule to be a legal comparator, which holds because each plate has a hidden key, its value divided by 10^digits - 1. Larger plates do not always go first: 9 goes before 10.",
  },
  {
    id: "r9-cmp-subtract", kind: "mcq", region: "R9", tags: ["comparators", "overflow", "bugs"],
    prompt: "A comparator for arbitrary 32-bit ints is written as `return a - b < 0;`. What is the problem?",
    choices: [
      "It sorts in descending order",
      "It returns true when `a` equals `b`",
      "The subtraction can overflow, for example with a = 2,000,000,000 and b = -2,000,000,000. Write `a < b`",
      "Nothing: it means exactly the same as `a < b` for every int",
    ],
    answer: 2,
    explanation: "The true difference is 4,000,000,000, which does not fit in an `int`. Signed overflow is undefined behaviour, and in practice the result often wraps to a negative number, which gives the wrong order. A direct comparison cannot overflow. The habit comes from C's `qsort`, whose comparator returns a negative, zero or positive int.",
  },
  {
    id: "r9-cmp-gap-parsons", kind: "parsons", region: "R9", tags: ["sorting", "parsons"],
    prompt: "Order the lines so the program finds the smallest difference between any two numbers. It prints `3`.",
    lines: [
      "#include <bits/stdc++.h>",
      "int main() {",
      "    int a[] = {40, 7, 22, 90, 25}, best = 1000;",
      "    std::sort(a, a + 5);",
      "    for (int i = 1; i < 5; ++i)",
      "        best = std::min(best, a[i] - a[i - 1]);",
      "    std::cout << best;",
      "}",
    ],
    explanation: "In sorted order, the closest partner of any value is one of its neighbours, so four subtractions replace all ten pairs. The sort has to come before the loop. Afterwards `a[i] - a[i - 1]` is never negative, so no absolute value is needed.",
  },
  {
    id: "r9-cmp-window", kind: "mcq", region: "R9", tags: ["sorting", "recognition", "bugs"],
    prompt: "For which of these tasks would sorting the input first destroy information that you need?",
    choices: [
      "Find the longest contiguous stretch of days with a total of at most k",
      "Find whether any value appears twice",
      "Find the k smallest values",
      "Count the pairs of values with a sum below a limit",
    ],
    answer: 0,
    explanation: "\"Contiguous\" refers to the arrival order, and a sort mixes the days up. That task calls for a sliding window or prefix sums. Duplicates, smallest values and pair counts depend only on which values exist, not on where they stand, so sorting is safe there, though not always the fastest way.",
  },
];
