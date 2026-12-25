import type { Lesson } from "@/lib/lessons/types";

/** R9 Sorting Steppes (CURRICULUM R9): sorting. Original wording. */
export const r9Lessons: Lesson[] = [
  {
    id: "r9-elementary-sorts", region: "R9", section: "R9",
    title: "Simple sorts, stability and the speed limit",
    summary: "Insertion, selection and bubble sort are rarely the final answer, but each is a loop with a one-line promise, which makes them the best place to practise invariants. They also show what stability means, and why no sort that only compares elements can beat n log n.",
    cardIds: ["r9-el-signal", "r9-el-invariants", "r9-el-shifts-trace", "r9-el-passes-predict", "r9-el-insertion-parsons", "r9-el-const-error", "r9-el-unstable-predict", "r9-el-ties", "r9-el-two-pass-cloze", "r9-el-five-items", "r9-el-counting-limit", "r9-el-magic-queue"],
    problemIds: ["crate-order", "parade-order"],
    pages: [
      {
        title: "Three loops, three promises",
        blocks: [
          { kind: "text", text: "Every simple sort grows a finished region one step at a time. What differs is the promise it makes about that region after each round. Learn the promise and you can rebuild the code from it." },
          { kind: "text", text: "Insertion sort promises: the first i elements are the ones that started there, now in order. Selection sort promises more: the first i elements are the i smallest of the whole array, already in their final places. Bubble sort makes the same promise from the other end: after k passes, the k largest sit at the back in their final places." },
          { kind: "code", run: true, caption: "Comparisons (c) and moves (m) on eight numbers. A move is one shift for insertion sort and one swap for the other two.", code: `#include <algorithm>
#include <iostream>
#include <utility>
#include <vector>

struct Cost { int compares = 0, moves = 0; };

// Before round i, a[0..i) holds its original values in sorted order.
Cost insertionSort(std::vector<int>& a) {
    Cost cost;
    for (int i = 1; i < static_cast<int>(a.size()); ++i) {
        int x = a[i], j = i;
        while (j > 0) {
            ++cost.compares;
            if (a[j - 1] <= x) break;  // stop at a tie: equal values keep their order
            a[j] = a[j - 1];           // shift the bigger value right
            ++cost.moves;
            --j;
        }
        a[j] = x;
    }
    return cost;
}

// Before round i, a[0..i) holds the i smallest values in their final places.
Cost selectionSort(std::vector<int>& a) {
    Cost cost;
    const int n = static_cast<int>(a.size());
    for (int i = 0; i + 1 < n; ++i) {
        int best = i;
        for (int j = i + 1; j < n; ++j) {
            ++cost.compares;
            if (a[j] < a[best]) best = j;
        }
        if (best != i) { std::swap(a[i], a[best]); ++cost.moves; }
    }
    return cost;
}

// After each pass, the largest value of a[0..end) has reached a[end - 1].
Cost bubbleSort(std::vector<int>& a) {
    Cost cost;
    bool swapped = true;
    for (int end = static_cast<int>(a.size()); swapped && end > 1; --end) {
        swapped = false;
        for (int j = 1; j < end; ++j) {
            ++cost.compares;
            if (a[j - 1] > a[j]) { std::swap(a[j - 1], a[j]); ++cost.moves; swapped = true; }
        }
    }
    return cost;
}

int main() {
    const std::vector<std::pair<const char*, std::vector<int>>> inputs{
        {"sorted  ", {1, 2, 3, 4, 5, 6, 7, 8}},
        {"nearly  ", {2, 1, 3, 5, 4, 6, 8, 7}},
        {"reversed", {8, 7, 6, 5, 4, 3, 2, 1}}};
    std::cout << "          insert   select   bubble\\n";
    for (const auto& [name, input] : inputs) {
        std::cout << name;
        for (auto sorter : {insertionSort, selectionSort, bubbleSort}) {
            std::vector<int> a = input;
            Cost cost = sorter(a);
            std::cout << "  " << cost.compares << "c " << cost.moves << 'm';
            if (!std::is_sorted(a.begin(), a.end())) std::cout << " BROKEN";
        }
        std::cout << '\\n';
    }
}
` },
          { kind: "text", text: "Read the table by column. Insertion sort adapts: it does one shift per inversion (a pair that is out of order), so it costs O(n + inversions), which is linear on sorted input and O(n^2) on reversed input. Selection sort never adapts: it always makes n(n - 1)/2 comparisons, but at most n - 1 swaps. Bubble sort can stop after a pass with no swaps, yet a small value stuck at the back still moves only one place per pass." },
          { kind: "idiom", title: "When insertion sort is the right answer", text: "Use it for tiny ranges and for data that is nearly sorted. If every element starts at most k places from where it belongs, each one shifts past at most 2k others, so the total is O(nk). Library sorts use this too: GNU's `std::sort` leaves short pieces of up to 16 elements to insertion sort." },
          { kind: "interview", text: "If you are asked to write a simple sort, say the promise before the code: 'before round i, the first i elements are sorted'. Then check it three ways: it holds at the start (one element is sorted), each round keeps it, and when i reaches n it says the whole array is sorted. That is a correctness proof in three sentences." },
        ],
      },
      {
        title: "Stability: what happens to ties",
        blocks: [
          { kind: "text", text: "A sort is stable when elements that compare equal keep the order they arrived in. It makes no difference for plain integers, because two 5s look the same. It matters as soon as you sort records by one field, because the other fields show whether the ties were shuffled." },
          { kind: "code", run: true, caption: "Sort marchers by height. Ada and Bo are both 3 tall, and Ada arrived first.", code: `#include <algorithm>
#include <iostream>
#include <string>
#include <utility>
#include <vector>

struct Marcher { std::string name; int height; };

void show(const char* label, const std::vector<Marcher>& v) {
    std::cout << label;
    for (const auto& m : v) std::cout << ' ' << m.name << m.height;
    std::cout << '\\n';
}

int main() {
    const std::vector<Marcher> arrived{{"Ada", 3}, {"Bo", 3}, {"Cy", 1}};
    auto shorter = [](const Marcher& a, const Marcher& b) { return a.height < b.height; };

    auto picked = arrived;  // selection sort: a long-distance swap jumps over ties
    for (size_t i = 0; i < picked.size(); ++i) {
        auto best = std::min_element(picked.begin() + i, picked.end(), shorter);
        std::swap(picked[i], *best);
    }
    show("selection: ", picked);

    auto stable = arrived;
    std::stable_sort(stable.begin(), stable.end(), shorter);
    show("stable:    ", stable);

    // Make any sort behave stably: break ties by arrival position.
    std::vector<std::pair<int, int>> keyed;  // {height, position}
    for (int i = 0; i < static_cast<int>(arrived.size()); ++i) keyed.push_back({arrived[i].height, i});
    std::sort(keyed.begin(), keyed.end());
    std::vector<Marcher> tied;
    for (const auto& [height, pos] : keyed) tied.push_back(arrived[pos]);
    show("tie-break: ", tied);
}
` },
          { kind: "text", text: "Selection sort swapped Ada with Cy, which threw Ada over Bo. Insertion sort and bubble sort only move an element past a strictly bigger neighbour, so ties never cross. Merge sort is stable if it takes ties from the left half. The usual quicksort and heap sort are not stable, because both swap across long distances." },
          { kind: "idiom", title: "Sorting by two fields", text: "Either write one comparator that checks the main field and then the tie-break, or sort twice with `std::stable_sort`: the least important field first, the most important one last. The last pass decides the order, and stability keeps the earlier pass alive among its ties. Radix sort is this idea applied to digits." },
          { kind: "pitfall", title: "std::sort can look stable in your tests", text: "`std::sort` makes no promise about ties. With GNU's library, ranges of up to 16 elements happen to come out stable because insertion sort handles them, and from 17 elements on the ties can move. So a ten-row test passes and the real data does not. If the order of ties matters, use `std::stable_sort` (it may allocate a buffer of O(n) elements) or add a tie-break." },
          { kind: "pitfall", title: "One character breaks it", text: "In insertion sort, `a[j - 1] <= x` stops at a tie. Change it to `<` and the new element walks past its equals: the output is still sorted, but the sort is no longer stable. A test on plain integers cannot catch that." },
        ],
      },
      {
        title: "Why comparisons cannot beat n log n",
        blocks: [
          { kind: "text", text: "Suppose a sort may only ask 'is x smaller than y?'. Each answer is yes or no, so after h comparisons it has seen at most 2^h different sequences of answers. But n distinct elements can arrive in n! orders, and each order needs different moves to fix it. If two orders gave the same answers, the sort would do the same thing to both and get one of them wrong. So 2^h must be at least n!, which means h >= log2(n!)." },
          { kind: "text", text: "Half of the factors in n! are at least n/2, so n! >= (n/2)^(n/2), and log2(n!) >= (n/2) * log2(n/2). That grows like n log n, so every comparison sort needs Ω(n log n) comparisons in the worst case. Merge sort needs O(n log n), so in terms of growth the limit is reached and cannot be improved." },
          { kind: "code", run: true, caption: "The limit against real sorts. Each worst case is measured by sorting every permutation of 1..n.", code: `#include <algorithm>
#include <cmath>
#include <iostream>
#include <numeric>
#include <utility>
#include <vector>

int insertionCompares(std::vector<int> a) {
    int count = 0;
    for (size_t i = 1; i < a.size(); ++i)
        for (size_t j = i; j > 0; --j) {
            ++count;
            if (a[j - 1] <= a[j]) break;
            std::swap(a[j - 1], a[j]);
        }
    return count;
}

int mergeCompares(std::vector<int>& a) {
    if (a.size() < 2) return 0;
    std::vector<int> left(a.begin(), a.begin() + a.size() / 2), right(a.begin() + a.size() / 2, a.end());
    int count = mergeCompares(left) + mergeCompares(right);
    size_t i = 0, j = 0, k = 0;
    while (i < left.size() && j < right.size()) {
        ++count;
        a[k++] = left[i] <= right[j] ? left[i++] : right[j++];  // ties from the left: stable
    }
    while (i < left.size()) a[k++] = left[i++];
    while (j < right.size()) a[k++] = right[j++];
    return count;
}

int main() {
    std::cout << "n\\tlimit\\tmerge\\tinsertion\\n";
    for (int n = 2; n <= 7; ++n) {
        int orders = 1, limit = 0;
        for (int i = 2; i <= n; ++i) orders *= i;
        while ((1 << limit) < orders) ++limit;  // smallest h with 2^h >= n!

        std::vector<int> p(n);
        std::iota(p.begin(), p.end(), 1);
        int merge = 0, insertion = 0;
        do {
            std::vector<int> a = p;
            merge = std::max(merge, mergeCompares(a));
            insertion = std::max(insertion, insertionCompares(p));
        } while (std::next_permutation(p.begin(), p.end()));
        std::cout << n << '\\t' << limit << '\\t' << merge << '\\t' << insertion << '\\n';
    }
    // log2(n!) for a million elements, through the log-gamma function
    std::cout << std::fixed;
    std::cout.precision(1);
    std::cout << "n = 10^6: " << std::lgamma(1e6 + 1) / std::log(2.0) / 1e6 << " million comparisons\\n";
}
` },
          { kind: "text", text: "Merge sort stays within one comparison of the limit for these sizes, while insertion sort falls behind quadratically. For a million elements no comparison sort can promise fewer than about 18.5 million comparisons." },
          { kind: "text", text: "The limit covers only sorts that learn by comparing. Counting sort, radix sort and buckets look at the value itself and use it as an array index, so one step has many possible outcomes instead of two. That is how they reach linear time, and why they need something extra: small integer keys, a fixed number of digits, or known bounds. Trail Rank and Dry Stretch in this region both rest on that idea." },
          { kind: "interview", text: "The limit is a quick way to reject an idea. If someone proposes a priority queue with O(1) push and O(1) pop-min that only compares keys, push n items and pop them all: that would sort in O(n), so it cannot exist. When asked 'can you do better than O(n log n)?', reply with a question: 'what do we know about the keys?'." },
        ],
      },
    ],
  },
];
