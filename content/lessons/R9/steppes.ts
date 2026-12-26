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
  {
    id: "r9-fast-sorts", region: "R9", section: "R9",
    title: "Quicksort, heap sort and sorts that never compare",
    summary: "Quicksort is one idea, partition, and most of its bugs come from the pivot, the borders and the duplicates. Heap sort gives the same growth as a guarantee, in place. Counting, radix and bucket sorts skip comparisons altogether, if you know enough about the keys.",
    cardIds: ["r9-fs-signal", "r9-fs-lomuto-trace", "r9-fs-hoare-ranges", "r9-fs-equal-predict", "r9-fs-pivots", "r9-fs-seed-error", "r9-fs-three-way-cloze", "r9-fs-heapify-trace", "r9-fs-build-cost", "r9-fs-counting-parsons", "r9-fs-radix-predict", "r9-fs-radix-negative"],
    problemIds: ["three-herds", "trail-rank", "dry-stretch"],
    pages: [
      {
        title: "Partition: Lomuto and Hoare",
        blocks: [
          { kind: "text", text: "Merge sort splits without looking and does its work while merging. Quicksort does the opposite: it works while splitting, so nothing is left to combine. Pick a pivot, move the smaller values to its left and the larger ones to its right, then sort the two sides on their own. The step that moves the values is the partition, and there are two classic ways to write it." },
          { kind: "text", text: "Lomuto's version scans once from left to right and keeps a border. Before each step, everything left of the border is smaller than the pivot, and everything between the border and the scan is not. At the end the pivot is swapped onto the border, which is its final place in the sorted array." },
          { kind: "text", text: "Hoare's version walks two fingers toward each other. The left one stops at a value that is not smaller than the pivot, the right one at a value that is not larger, and the two values trade places. When the fingers meet, no value on the left part exceeds the pivot, and no value on the right part is below it." },
          { kind: "code", run: true, caption: "One partition of 7 2 9 4 1 8 3 5 by each scheme (Lomuto's pivot is the 5, Hoare's is the 4), then the average number of swaps over every order of eight values.", code: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <utility>
#include <vector>

int swaps = 0;
void trade(int& a, int& b) { std::swap(a, b); ++swaps; }

// Pivot = last value. Returns its final index p: v[lo..p-1] < pivot <= v[p+1..hi].
int lomuto(std::vector<int>& v, int lo, int hi) {
    const int pivot = v[hi];
    int border = lo;  // v[lo..border-1] < pivot, v[border..i-1] >= pivot
    for (int i = lo; i < hi; ++i)
        if (v[i] < pivot) trade(v[i], v[border++]);
    trade(v[border], v[hi]);
    return border;
}

// Pivot = middle value. Returns j < hi: v[lo..j] <= pivot <= v[j+1..hi].
int hoare(std::vector<int>& v, int lo, int hi) {
    const int pivot = v[lo + (hi - lo) / 2];
    int i = lo - 1, j = hi + 1;
    while (true) {
        do ++i; while (v[i] < pivot);
        do --j; while (v[j] > pivot);
        if (i >= j) return j;
        trade(v[i], v[j]);
    }
}

void sortLomuto(std::vector<int>& v, int lo, int hi) {
    if (lo >= hi) return;
    int p = lomuto(v, lo, hi);
    sortLomuto(v, lo, p - 1);  // the pivot at p is finished
    sortLomuto(v, p + 1, hi);
}

void sortHoare(std::vector<int>& v, int lo, int hi) {
    if (lo >= hi) return;
    int j = hoare(v, lo, hi);
    sortHoare(v, lo, j);       // j stays in: it is only a cut, not a finished value
    sortHoare(v, j + 1, hi);
}

int main() {
    std::vector<int> a{7, 2, 9, 4, 1, 8, 3, 5}, b = a;
    int p = lomuto(a, 0, 7), j = hoare(b, 0, 7);
    std::cout << "lomuto:";
    for (int x : a) std::cout << ' ' << x;
    std::cout << "  pivot at " << p << "\\nhoare: ";
    for (int x : b) std::cout << ' ' << x;
    std::cout << "  cut after " << j << "\\n";

    std::vector<int> order(8);
    std::iota(order.begin(), order.end(), 1);
    int runs = 0, lomutoSwaps = 0, hoareSwaps = 0;
    bool ok = true;
    do {
        ++runs;
        a = b = order;
        swaps = 0; lomuto(a, 0, 7); lomutoSwaps += swaps;
        swaps = 0; hoare(b, 0, 7); hoareSwaps += swaps;
        a = b = order;
        sortLomuto(a, 0, 7);
        sortHoare(b, 0, 7);
        ok = ok && std::is_sorted(a.begin(), a.end()) && a == b;
    } while (std::next_permutation(order.begin(), order.end()));
    std::cout << std::fixed;
    std::cout.precision(2);
    std::cout << "average swaps\\nlomuto: " << 1.0 * lomutoSwaps / runs
              << "\\nhoare:  " << 1.0 * hoareSwaps / runs << (ok ? "\\nall sorted" : "\\nBROKEN") << '\\n';
}
` },
          { kind: "text", text: "Both cost O(n) per partition. Lomuto is easier to remember and tells you where the pivot ends up, which is what quickselect wants. Hoare makes far fewer swaps: it trades only when both fingers have stopped, while Lomuto swaps once for every value smaller than the pivot, even when that value is already in place." },
          { kind: "pitfall", title: "The borders do not mix", text: "Lomuto recurses into `[lo, p - 1]` and `[p + 1, hi]`. Hoare recurses into `[lo, j]` and `[j + 1, hi]`, because index j is a cut and not a finished pivot. Hoare also must not take `v[hi]` as its pivot: if that is the only largest value, j comes back as hi, and the left call gets the same range again, forever. The rounded-down middle is safe." },
          { kind: "interview", text: "If you are free to choose, write the version whose promise you can say aloud. State what holds for each block of the array during the scan, then test the code by hand on two elements, in order and out of order. Most partition bugs already show at size two." },
        ],
      },
      {
        title: "Pivots, duplicates and the quadratic trap",
        blocks: [
          { kind: "text", text: "If every pivot lands near the middle, there are about log2 n levels of O(n) work. If every pivot is the smallest or largest value, each partition removes one element, and the total is n(n - 1)/2 comparisons with a recursion n levels deep. With the last value as pivot, that worst case is an array that is already sorted, which real data often is." },
          { kind: "text", text: "A random pivot repairs this for distinct values. No fixed input is bad any more: a one-scan partition is expected to make at most about 1.39 n log2 n comparisons, whatever the starting order (Hoare makes a few more, because its fingers overlap). The quadratic case still exists, but it now needs bad luck, not bad data." },
          { kind: "text", text: "Random pivots do not help when many values are equal. If all n values are the same, every pivot is the same too, and Lomuto puts nothing on the left. The cure is a three-way partition: smaller, equal, larger. The equal block is finished, so only the outer blocks are sorted further." },
          { kind: "code", run: true, caption: "Comparisons with the pivot for 2,000 values in random order, already sorted, and all equal.", code: `#include <algorithm>
#include <iomanip>
#include <iostream>
#include <random>
#include <utility>
#include <vector>

std::mt19937 rng(7);  // fixed seed, so that the table is repeatable
long long compares = 0;

int randomIndex(int lo, int hi) { return lo + static_cast<int>(rng() % (hi - lo + 1)); }

void lomutoSort(std::vector<int>& v, int lo, int hi, bool randomPivot) {
    if (lo >= hi) return;
    if (randomPivot) std::swap(v[randomIndex(lo, hi)], v[hi]);
    int border = lo;
    for (int i = lo; i < hi; ++i) {
        ++compares;
        if (v[i] < v[hi]) std::swap(v[i], v[border++]);
    }
    std::swap(v[border], v[hi]);
    lomutoSort(v, lo, border - 1, randomPivot);
    lomutoSort(v, border + 1, hi, randomPivot);
}

void hoareSort(std::vector<int>& v, int lo, int hi) {
    if (lo >= hi) return;
    std::swap(v[randomIndex(lo, hi)], v[lo]);  // to the front, never to the back
    const int pivot = v[lo];
    int i = lo - 1, j = hi + 1;
    while (true) {
        do { ++i; ++compares; } while (v[i] < pivot);
        do { --j; ++compares; } while (v[j] > pivot);
        if (i >= j) break;
        std::swap(v[i], v[j]);
    }
    hoareSort(v, lo, j);
    hoareSort(v, j + 1, hi);
}

void threeWaySort(std::vector<int>& v, int lo, int hi) {
    if (lo >= hi) return;
    const int pivot = v[randomIndex(lo, hi)];
    int lt = lo, i = lo, gt = hi;
    // [lo, lt) < pivot, [lt, i) == pivot, (gt, hi] > pivot
    while (i <= gt) {
        ++compares;  // one three-way comparison
        if (v[i] < pivot) std::swap(v[lt++], v[i++]);
        else if (v[i] > pivot) std::swap(v[i], v[gt--]);  // v[i] is new: look at it again
        else ++i;
    }
    threeWaySort(v, lo, lt - 1);
    threeWaySort(v, gt + 1, hi);
}

int main() {
    const int n = 2000;
    std::vector<int> sorted(n), shuffled(n), equal(n, 5);
    for (int i = 0; i < n; ++i) sorted[i] = shuffled[i] = i;
    for (int i = n - 1; i > 0; --i) std::swap(shuffled[i], shuffled[randomIndex(0, i)]);

    std::cout << "pivot        random  sorted   equal\\n";
    const char* names[]{"lomuto last", "lomuto rand", "hoare rand ", "3-way rand "};
    for (int kind = 0; kind < 4; ++kind) {
        std::cout << names[kind];
        for (const auto& input : {shuffled, sorted, equal}) {
            std::vector<int> v = input;
            compares = 0;
            if (kind < 2) lomutoSort(v, 0, n - 1, kind == 1);
            if (kind == 2) hoareSort(v, 0, n - 1);
            if (kind == 3) threeWaySort(v, 0, n - 1);
            std::cout << std::setw(8) << compares;
            if (!std::is_sorted(v.begin(), v.end())) std::cout << "BROKEN";
        }
        std::cout << '\\n';
    }
}
` },
          { kind: "text", text: "Read the last column. Lomuto stays quadratic on equal values even with a random pivot. Hoare survives, because both fingers stop at values equal to the pivot, so the pointless-looking swaps keep the cut in the middle. The three-way version finishes in a single pass. Three Herds, in this region, is that one pass with the pivot fixed at 1." },
          { kind: "idiom", title: "Keep the stack small", text: "Recurse into the smaller side and handle the larger side with a loop (`lo = p + 1` or `hi = p - 1`). Each real call then covers at most half of the range, so the stack is O(log n) deep even when the time goes quadratic. Without this, sorted input and a last-value pivot can overflow the stack as well as the time limit." },
          { kind: "pitfall", title: "After a swap from the right, do not advance", text: "In the three-way loop, the value that arrives from position `gt` has not been looked at yet. Writing `++i` in that branch skips it, and the bug shows only on some inputs. The swap with `lt` is different: that value has already been scanned, so moving on is safe." },
          { kind: "interview", text: "Say all three numbers: expected O(n log n) with a random pivot, O(n^2) in the worst case, O(log n) stack if you recurse into the smaller side. Then add that `std::sort` has to be O(n log n) in every case. Common libraries get there by starting as quicksort and switching to heap sort when the recursion becomes too deep, a mix known as introsort." },
        ],
      },
      {
        title: "Heap sort: a guarantee without extra memory",
        blocks: [
          { kind: "text", text: "Selection sort wastes its time looking for the next extreme value. Heap sort is the same plan with a better search. Treat the array as a binary tree in which the children of index i sit at 2i + 1 and 2i + 2, and keep every parent at least as large as its children. That is a max-heap, and its largest value is always at index 0." },
          { kind: "text", text: "First turn the whole array into a heap. Then repeat: swap the root with the last value of the heap, shrink the heap by one, and let the new root sink to its place. The array is always a heap followed by a sorted suffix that holds the largest values, so no second array is needed." },
          { kind: "code", run: true, caption: "The heap is left of the bar and the finished suffix is right of it. Below: the swaps needed to build a heap in two ways.", code: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <utility>
#include <vector>

int swaps = 0;

// Both subtrees of i are heaps. Let v[i] sink until the tree at i is a heap too.
void siftDown(std::vector<int>& v, int i, int size) {
    while (2 * i + 1 < size) {
        int child = 2 * i + 1;
        if (child + 1 < size && v[child + 1] > v[child]) ++child;  // the larger child
        if (v[i] >= v[child]) return;
        std::swap(v[i], v[child]);
        ++swaps;
        i = child;
    }
}

void buildHeap(std::vector<int>& v) {
    const int n = static_cast<int>(v.size());
    for (int i = n / 2 - 1; i >= 0; --i) siftDown(v, i, n);  // from the last parent up to the root
}

void show(const std::vector<int>& v, int size) {
    for (int i = 0; i < static_cast<int>(v.size()); ++i) std::cout << (i == size ? "| " : "") << v[i] << ' ';
    std::cout << '\\n';
}

int main() {
    std::vector<int> v{3, 1, 4, 1, 5, 9, 2, 6};
    buildHeap(v);
    show(v, 8);
    for (int end = 7; end > 0; --end) {
        std::swap(v[0], v[end]);  // the largest value of the heap is now final
        siftDown(v, 0, end);
        show(v, end);
    }

    std::vector<int> rising(1023);
    std::iota(rising.begin(), rising.end(), 1);
    std::vector<int> sunk = rising;
    swaps = 0;
    buildHeap(sunk);
    std::cout << "bottom-up build: " << swaps << " swaps\\n";

    int pushes = 0;  // the other way: add the values one by one and let each rise
    for (int i = 0; i < 1023; ++i)
        for (int j = i; j > 0 && rising[(j - 1) / 2] < rising[j]; j = (j - 1) / 2) {
            std::swap(rising[(j - 1) / 2], rising[j]);
            ++pushes;
        }
    std::cout << "one by one:      " << pushes << " swaps"
              << (std::is_heap(sunk.begin(), sunk.end()) && std::is_heap(rising.begin(), rising.end()) ? "" : " BROKEN") << '\\n';
}
` },
          { kind: "text", text: "Building from the bottom is O(n), not O(n log n). Half of the nodes are leaves and never sink, a quarter sink at most one level, an eighth at most two, and n/4 + 2n/8 + 3n/16 + ... adds up to at most n. Adding the values one by one is the other way round: half of the nodes sit on the lowest level, and each may have to climb the full log n levels." },
          { kind: "text", text: "The second phase makes n - 1 sinks of at most log2 n levels each, so the whole sort is O(n log n) for every input, with O(1) extra space. The price is speed in practice and stability. A sinking value jumps across the array, which is hard on the cache, and the long swaps shuffle ties. A well-written quicksort is usually faster on average." },
          { kind: "idiom", title: "The library version", text: "`std::make_heap(v.begin(), v.end())` builds the max-heap and `std::sort_heap(v.begin(), v.end())` empties it into sorted order. `std::partial_sort` puts the smallest k values in front in about O(n log k), and libraries usually do that with a heap of size k. Heap Highlands returns to heaps as a data structure." },
          { kind: "pitfall", title: "Two borders to check", text: "The first parent to sink is `n / 2 - 1`; everything after it is a leaf. In the second phase pass the shrunken size to `siftDown`. If you pass n, the largest value climbs straight back into the heap and the suffix is ruined." },
        ],
      },
      {
        title: "Counting, radix and bucket sorts",
        blocks: [
          { kind: "text", text: "These sorts use the key as an address, so the n log n limit does not apply to them. Counting sort suits integer keys from a small range of K values. Count each key, turn the counts into starting positions with a running sum, then copy each record to the next free position of its key. That is O(n + K) time, and it is stable because records with equal keys are placed in arrival order." },
          { kind: "text", text: "Radix sort handles larger keys by running a stable counting sort on one digit at a time, starting with the least significant. After pass d the records are in order by their last d digits: the new digit decides, and stability keeps the earlier order among equal digits. With b-bit digits, 32-bit keys need 32/b passes (rounded up) of O(n + 2^b) each." },
          { kind: "code", run: true, caption: "Three decimal passes by hand, then base 256 on signed 32-bit integers checked against std::sort.", code: `#include <algorithm>
#include <array>
#include <cstdint>
#include <iostream>
#include <random>
#include <vector>

// Stable counting sort of v by digit(x), which must return a value in [0, K).
template <int K, typename T, typename Digit>
void countingPass(std::vector<T>& v, Digit digit) {
    std::array<int, K + 1> next{};
    for (const T& x : v) ++next[digit(x) + 1];
    for (int k = 1; k <= K; ++k) next[k] += next[k - 1];  // next[k] = how many keys are below k
    std::vector<T> out(v.size());
    for (const T& x : v) out[next[digit(x)]++] = x;       // arrival order: stable
    v.swap(out);
}

void radixSort(std::vector<int>& v) {
    for (int shift = 0; shift < 32; shift += 8)
        countingPass<256>(v, [shift](int x) {
            // Flipping the sign bit puts the negative numbers before the others.
            const std::uint32_t key = static_cast<std::uint32_t>(x) ^ 0x80000000u;
            return static_cast<int>(key >> shift & 255u);
        });
}

int main() {
    std::vector<int> v{284, 91, 607, 215, 684, 30, 211};
    for (int power : {1, 10, 100}) {
        countingPass<10>(v, [power](int x) { return x / power % 10; });
        std::cout << "by " << power << (power == 1 ? "s:  " : power == 10 ? "s: " : "s:");
        for (int x : v) std::cout << ' ' << x;
        std::cout << '\\n';
    }

    std::mt19937 rng(9);
    std::vector<int> big(100000);
    for (int& x : big) x = static_cast<int>(rng());
    big[0] = INT32_MIN;
    big[1] = INT32_MAX;
    std::vector<int> expected = big;
    std::sort(expected.begin(), expected.end());
    radixSort(big);
    std::cout << "100000 signed ints in 4 passes: " << (big == expected ? "ok" : "BROKEN") << '\\n';
}
` },
          { kind: "text", text: "Bucket sort is for keys that are spread evenly over a known range, such as real numbers in [0, 1). Make n equal buckets, drop each value into bucket floor(n * x), sort every bucket, and join them. An even spread leaves about one value per bucket, so the expected time is O(n). If the values cluster in one bucket, you are back to the cost of the sort used inside it." },
          { kind: "text", text: "Often the buckets matter more than the sort. Trail Rank counts into n + 1 slots because larger values can be capped at n. Dry Stretch keeps only the smallest and largest value of each bucket, because the answer can never lie inside one." },
          { kind: "idiom", title: "Which sort?", text: "Default: `std::sort`. Ties must keep their order: `std::stable_sort`. Small integer range: counting sort. Many fixed-width integers: radix sort. Only the k-th value: `std::nth_element`. O(n log n) in the worst case with O(1) extra space: heap sort. A linked list, or data too large for memory: merge sort. Few distinct values: a three-way partition." },
          { kind: "pitfall", title: "Counting sort on a huge range", text: "O(n + K) is only linear while K is about as large as n. Ten values up to 10^9 would need a table of a billion counters. Check the constraints for the range of the values, not just for n, and subtract the minimum first if the keys can be negative." },
          { kind: "interview", text: "'Can you beat O(n log n)?' is a question about the keys. Ask for their range, width and spread, then name the condition along with the cost: 'the values are 0 to 100, so counting sort is O(n + 101)'. Mention the O(n) output array as well, because it is the usual reason to stay with an in-place sort." },
        ],
      },
    ],
  },
  {
    id: "r9-comparators", region: "R9", section: "R9",
    title: "Comparators, and sorting as a first move",
    summary: "A comparator answers one question: must a come before b? Break its rules and `std::sort` may crash. Follow them and one line can express almost any order. Often the sort is not the answer at all, but the step that makes the rest easy.",
    cardIds: ["r9-cmp-signal", "r9-cmp-valid", "r9-cmp-crash", "r9-cmp-member-error", "r9-cmp-tie-cloze", "r9-cmp-index-trace", "r9-cmp-set-predict", "r9-cmp-heap-predict", "r9-cmp-pairwise", "r9-cmp-subtract", "r9-cmp-gap-parsons", "r9-cmp-window"],
    problemIds: ["banner-number", "bridge-clash", "corral-call", "caravan-zigzag"],
    pages: [
      {
        title: "The rules behind the comparator",
        blocks: [
          { kind: "text", text: "`std::sort` knows nothing about your data. It only calls `comp(a, b)` and reads the reply as \"a must come before b\". If neither must come before the other, the two are tied, and they may end up in either order." },
          { kind: "text", text: "The replies have to fit together. C++ calls the required shape a strict weak ordering, and it comes down to four checks. Self: nothing comes before itself. Both ways: a before b and b before a are never both true. Chain: if a is before b and b is before c, then a is before c. Ties: if a ties with b and b ties with c, then a ties with c." },
          { kind: "code", run: true, caption: "Six candidate rules, tested on every pair and triple of the nine points with x and y from 0 to 2.", code: `#include <iomanip>
#include <iostream>
#include <vector>

struct Point { int x, y; };

template <typename Before>
void check(const char* name, Before before) {
    std::vector<Point> all;
    for (int x = 0; x < 3; ++x)
        for (int y = 0; y < 3; ++y) all.push_back({x, y});
    auto tied = [&](const Point& a, const Point& b) { return !before(a, b) && !before(b, a); };

    bool self = true, both = true, chain = true, ties = true;
    for (const auto& a : all) {
        if (before(a, a)) self = false;
        for (const auto& b : all) {
            const bool same = a.x == b.x && a.y == b.y;
            if (!same && before(a, b) && before(b, a)) both = false;
            for (const auto& c : all) {
                if (before(a, b) && before(b, c) && !before(a, c)) chain = false;
                if (tied(a, b) && tied(b, c) && !tied(a, c)) ties = false;
            }
        }
    }
    std::cout << std::left << std::setw(13) << name;
    for (bool ok : {self, both, chain, ties}) std::cout << std::setw(6) << (ok ? "ok" : "FAIL");
    std::cout << '\\n';
}

int main() {
    std::cout << "rule         self  both  chain ties\\n";
    check("x, then y", [](Point a, Point b) { return a.x != b.x ? a.x < b.x : a.y < b.y; });
    check("x only", [](Point a, Point b) { return a.x < b.x; });
    check("x with <=", [](Point a, Point b) { return a.x <= b.x; });
    check("x or y", [](Point a, Point b) { return a.x < b.x || a.y < b.y; });
    check("x and y", [](Point a, Point b) { return a.x < b.x && a.y < b.y; });
    check("x + 1 < x", [](Point a, Point b) { return a.x + 1 < b.x; });
}
` },
          { kind: "text", text: "Only the first two rules may be given to `sort`. \"x or y\" says that (0, 1) and (1, 0) each come first. \"x and y\" looks harmless, but (0, 0) ties with (0, 2), and (0, 2) ties with (1, 1), yet (0, 0) comes before (1, 1). The last rule treats values within 1 as equal: 0 ties with 1 and 1 ties with 2, but 0 comes before 2." },
          { kind: "pitfall", title: "Never write <= in a comparator", text: "A partition loop such as `while (comp(v[i], pivot)) ++i;` has no bounds check, because it counts on the pivot to stop it. With `<=`, a value equal to the pivot does not stop the scan, so on many equal values it can run off the end of the array. The behaviour is undefined: it may work on small tests and crash on the hidden ones. The same goes for `>=`." },
          { kind: "idiom", title: "A quick self-test", text: "Ask what the comparator returns for two identical elements. It must be `false`. This one question catches `<=`, `>=` and a final `return true`. When you test locally with GNU's library, `-D_GLIBCXX_DEBUG` makes `std::sort` check it for you." },
        ],
      },
      {
        title: "Writing the order you mean",
        blocks: [
          { kind: "text", text: "Say the order as a sentence first: \"most wins first, then the lighter one, then by name\". Each comma is one level. Compare the first level where the two elements differ, and let the last level decide. To reverse a level, swap a and b on that level; do not negate the result." },
          { kind: "code", run: true, caption: "The same three-level order written twice, a sort of positions, and a set that uses a comparator.", code: `#include <algorithm>
#include <iostream>
#include <numeric>
#include <set>
#include <string>
#include <tuple>
#include <vector>

struct Rider { std::string name; int wins, weight; };

bool byLevels(const Rider& a, const Rider& b) {
    if (a.wins != b.wins) return a.wins > b.wins;          // most wins first
    if (a.weight != b.weight) return a.weight < b.weight;  // then the lighter one
    return a.name < b.name;                                // then A to Z
}

bool byTie(const Rider& a, const Rider& b) {  // b.wins is on the left: that level is reversed
    return std::tie(b.wins, a.weight, a.name) < std::tie(a.wins, b.weight, b.name);
}

int main() {
    const std::vector<Rider> riders{{"Oro", 3, 61}, {"Pip", 5, 70}, {"Kes", 3, 58}, {"Ada", 5, 70}};
    for (auto comp : {byLevels, byTie}) {
        std::vector<Rider> v = riders;
        std::sort(v.begin(), v.end(), comp);
        for (const auto& r : v) std::cout << r.name << ' ';
        std::cout << '\\n';
    }

    // Sort positions, not riders, when the answer needs the original index.
    std::vector<int> order(riders.size());
    std::iota(order.begin(), order.end(), 0);
    std::sort(order.begin(), order.end(), [&](int i, int j) { return byLevels(riders[i], riders[j]); });
    for (int i : order) std::cout << i << ' ';
    std::cout << '\\n';

    // A set keeps one element of each group of ties.
    auto fewerWins = [](const Rider& a, const Rider& b) { return a.wins < b.wins; };
    std::set<Rider, decltype(fewerWins)> podium(riders.begin(), riders.end(), fewerWins);
    std::cout << podium.size() << " of " << riders.size() << " riders in the set\\n";
}
` },
          { kind: "text", text: "`std::tie` builds a tuple of references, and tuples compare level by level, so it cannot get the levels wrong. The if-chain is longer but easier to explain and to change. Both are fine in an interview. Corral Call needs an order like this for the animals that were not called." },
          { kind: "pitfall", title: "Ties are duplicates in a set or map", text: "`std::set` and `std::map` never use `==`. Two keys that tie under the comparator count as the same key, so the second one is silently dropped. Add levels until only truly equal elements tie; an id or an index is a safe last level." },
          { kind: "pitfall", title: "Priority queues look reversed", text: "`std::priority_queue` puts on top the element that would come last in sorted order. The default `less` therefore gives a max-heap, and a min-heap needs `greater`. A comparator that sorts a vector the way you want gives you the opposite end first in a queue." },
          { kind: "idiom", title: "Cheap calls", text: "A sort calls the comparator about n log2 n times. Take parameters as `const auto&` so that strings and vectors are not copied, and capture lookup tables by reference: `[&rank]`. If a key is slow to compute, compute all keys once and sort pairs of (key, index)." },
        ],
      },
      {
        title: "When the order depends on the pair",
        blocks: [
          { kind: "text", text: "Sometimes no obvious key exists, but you can tell which of two neighbours should go first. Banner Number asks for the largest number made from all the plates. Numeric order fails, since 9 should go before 10. Text order fails too, since 3 should go before 30. What does work is trying both orders of the pair: a goes first if the text a + b is larger than b + a." },
          { kind: "code", run: true, caption: "How often each rule finds the best banner, over every set of three different plates from 1 to 60.", code: `#include <algorithm>
#include <iostream>
#include <string>
#include <vector>

std::string join(const std::vector<int>& v) {
    std::string s;
    for (int x : v) s += std::to_string(x);
    return s;
}

// 10^digits - 1, for example 99 for a two-digit plate.
long long nines(int x) {
    long long p = 10;
    while (p <= x) p *= 10;
    return p - 1;
}

int main() {
    auto numeric = [](int a, int b) { return a > b; };
    auto text = [](int a, int b) { return std::to_string(a) > std::to_string(b); };
    auto paired = [](int a, int b) {
        const std::string s = std::to_string(a), t = std::to_string(b);
        return s + t > t + s;
    };

    int sets = 0, hits[3]{};
    for (int a = 1; a <= 60; ++a)
        for (int b = a + 1; b <= 60; ++b)
            for (int c = b + 1; c <= 60; ++c) {
                ++sets;
                std::vector<int> v{a, b, c};
                std::string best;  // all six orders have equal length, so text order is numeric order
                do best = std::max(best, join(v)); while (std::next_permutation(v.begin(), v.end()));
                std::sort(v.begin(), v.end(), numeric); hits[0] += join(v) == best;
                std::sort(v.begin(), v.end(), text);    hits[1] += join(v) == best;
                std::sort(v.begin(), v.end(), paired);  hits[2] += join(v) == best;
            }
    std::cout << "sets:     " << sets << "\\nnumeric:  " << hits[0] << "\\ntext:     " << hits[1]
              << "\\npaired:   " << hits[2] << '\\n';

    // The hidden key: a goes before b exactly when a / nines(a) > b / nines(b).
    bool same = true;
    for (int a = 1; a <= 1200; ++a)
        for (int b = 1; b <= 1200; ++b) same = same && paired(a, b) == (a * nines(b) > b * nines(a));
    std::cout << "same as the hidden key: " << (same ? "yes" : "NO") << '\\n';
}
` },
          { kind: "text", text: "A pairwise rule needs two arguments. First, is it a legal comparator? Here it is, because a hidden key exists. If a has p digits and b has q digits, then a + b is the number a * 10^q + b, and b + a is b * 10^p + a. Rearranged, a goes first exactly when a / (10^p - 1) is larger than b / (10^q - 1). Each plate has its own fixed number, so this is an ordinary sort by key, largest first." },
          { kind: "text", text: "Second, does the sorted order give the best total? Use an exchange argument. Suppose the best answer had two neighbours in the wrong order. Swapping them changes nothing before or after the pair and makes the pair itself larger, so the answer was not the best. No wrong neighbours means the whole list is sorted." },
          { kind: "pitfall", title: "Better for two is not always legal", text: "\"Beats\" can go round in a circle, as in rock, paper, scissors. A rule like that fails the chain check, and no sorted order exists. Before you trust a pairwise rule, find the key behind it, or at least test triples against a brute force." },
          { kind: "interview", text: "Offer the exchange argument before you are asked: 'if two neighbours are out of order, swapping them improves the result and touches nothing else'. It takes ten seconds, and it separates a proof from a lucky guess. The same argument justifies most greedy solutions that start with a sort." },
        ],
      },
      {
        title: "Sort first, then solve",
        blocks: [
          { kind: "text", text: "Many problems never ask for sorted output but become easy once the data is in order. Sorting puts equal values side by side, puts close values side by side, and lets one index move only forward. An O(n^2) search over pairs then often shrinks to O(n log n) for the sort and O(n) for one sweep." },
          { kind: "code", run: true, caption: "Two sweeps after a sort. Both keep the original positions, and both are checked against brute force.", code: `#include <algorithm>
#include <climits>
#include <cstdlib>
#include <iostream>
#include <random>
#include <utility>
#include <vector>

// Smallest distance between two camps. In sorted order only neighbours can be the closest.
int closest(const std::vector<int>& camps, int& first, int& second) {
    std::vector<std::pair<int, int>> v;  // (place, original index)
    for (int i = 0; i < static_cast<int>(camps.size()); ++i) v.push_back({camps[i], i});
    std::sort(v.begin(), v.end());
    int best = INT_MAX;
    for (size_t i = 1; i < v.size(); ++i)
        if (v[i].first - v[i - 1].first < best) {
            best = v[i].first - v[i - 1].first;
            first = v[i - 1].second;
            second = v[i].second;
        }
    return best;
}

// For each question t: how many riders arrived by time t? Answers are in the order asked.
std::vector<int> arrivedBy(std::vector<int> arrivals, const std::vector<int>& asked) {
    std::vector<std::pair<int, int>> questions;  // (time, position of the answer)
    for (int i = 0; i < static_cast<int>(asked.size()); ++i) questions.push_back({asked[i], i});
    std::sort(arrivals.begin(), arrivals.end());
    std::sort(questions.begin(), questions.end());
    std::vector<int> answer(asked.size());
    size_t seen = 0;  // only moves forward
    for (const auto& [time, slot] : questions) {
        while (seen < arrivals.size() && arrivals[seen] <= time) ++seen;
        answer[slot] = static_cast<int>(seen);
    }
    return answer;
}

int main() {
    int i = 0, j = 0;
    const int gap = closest({40, 7, 22, 90, 25}, i, j);
    std::cout << "gap " << gap << " between camps " << i << " and " << j << "\\narrived:";
    for (int x : arrivedBy({5, 1, 9, 5}, {9, 0, 5, 4})) std::cout << ' ' << x;
    std::cout << '\\n';

    std::mt19937 rng(3);
    bool ok = true;
    for (int round = 0; round < 500; ++round) {
        std::vector<int> a(2 + rng() % 9), q(1 + rng() % 6);
        for (int& x : a) x = static_cast<int>(rng() % 40);
        for (int& x : q) x = static_cast<int>(rng() % 40);
        int best = INT_MAX;
        for (size_t s = 0; s < a.size(); ++s)
            for (size_t t = s + 1; t < a.size(); ++t) best = std::min(best, std::abs(a[s] - a[t]));
        ok = ok && closest(a, i, j) == best && i != j && std::abs(a[i] - a[j]) == best;
        const std::vector<int> got = arrivedBy(a, q);
        for (size_t k = 0; k < q.size(); ++k)
            ok = ok && got[k] == std::count_if(a.begin(), a.end(), [&](int x) { return x <= q[k]; });
    }
    std::cout << (ok ? "500 random rounds ok" : "BROKEN") << '\\n';
}
` },
          { kind: "text", text: "The second function answers the questions offline: all of them are known in advance, so they can be handled in the most convenient order and written back to their own slots. If they arrived one at a time, you would sort the arrivals once and use `upper_bound` for each question." },
          { kind: "text", text: "This region uses the move several times. Bridge Clash sorts crossings by start time, so the first clash is between neighbours. Caravan Zigzag sorts, cuts the list in half and deals from both halves. Later, two pointers, interval sweeps and most greedy methods start the same way." },
          { kind: "idiom", title: "Which key?", text: "Ask what the sweep must already know when it reaches an element. To find overlaps, sort by start. To pick as many non-overlapping intervals as possible, sort by end. For duplicates, sort by the value itself: after `std::sort`, `v.erase(std::unique(v.begin(), v.end()), v.end())` keeps one of each." },
          { kind: "pitfall", title: "What a sort destroys", text: "Sorting loses the original positions and every contiguous run. If the answer needs indices, sort pairs or positions. If the question is about a subarray, a substring or 'the next element to the right', do not sort: the arrival order is part of the problem. It also changes the caller's array, so say so or sort a copy." },
          { kind: "interview", text: "Price the sort aloud: 'O(n log n) to sort, then one O(n) pass, so O(n log n) in total'. Then say whether you need it. If only equality matters, as in finding a duplicate, a hash set does it in O(n) expected time and O(n) space. Sorting wins when order matters or when extra memory is tight." },
        ],
      },
    ],
  },
];
