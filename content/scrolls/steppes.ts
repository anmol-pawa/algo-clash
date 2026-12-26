import type { Scroll } from "@/lib/forge/types";

/** CUR §4 #48 "three-way partition". Template equals content/problems/R9/three-herds/solution.cpp (tested). */
export const threeWayScroll: Scroll = {
  id: "three-way-partition",
  cur: 48,
  title: "Scroll of the Three Pens",
  region: "R9",
  blurb: "Grow a low pen from the front and a high pen from the back while one pointer walks the unseen middle: three groups in one pass, in place.",
  problemId: "three-herds",
  template: `class Solution {
public:
    void threeHerds(vector<int>& line) {
        // Invariant: [0, low) holds goats (0), [low, mid) sheep (1), (high, end] yaks (2).
        // Everything in [mid, high] has not been looked at yet.
        int low = 0;
        int mid = 0;
        int high = static_cast<int>(line.size()) - 1;
        while (mid <= high) {
            if (line[mid] == 0) {
                swap(line[low++], line[mid++]);
            } else if (line[mid] == 1) {
                ++mid;
            } else {
                // The animal swapped in from the back is unknown, so mid stays put.
                swap(line[mid], line[high--]);
            }
        }
    }
};
`,
  annotations: [
    { line: 3, note: "The array comes in by reference and nothing is returned: the judge reads the same vector after the call." },
    { line: 4, note: "Say this invariant before you code. Four regions: 0s, then 1s, then unseen, then 2s. Every branch below only has to keep it true." },
    { line: 6, note: "low is where the next 0 goes. Everything before it is already a 0." },
    { line: 7, note: "mid is the first unseen element. At the start the whole array is unseen, so low and mid are both 0." },
    { line: 8, note: "high is the last unseen element, an inclusive bound. The 2s live strictly after it." },
    { line: 9, note: "mid <= high, because high is inclusive: when they are equal, one element is still unseen." },
    { line: 11, note: "Both pointers move. What comes back from low is either a 1 that was already seen or, when low == mid, the 0 itself, so mid has nothing left to check." },
    { line: 13, note: "A 1 is already in the right place: the block of 1s simply grows by one." },
    { line: 16, note: "Only high moves. The element that arrives from the back has never been looked at, so the next round must test it at the same mid." },
  ],
  traceCardIds: [
    "forge-three-way-partition-trace-basic",
    "forge-three-way-partition-trace-edges",
    "forge-three-way-partition-trace-steps",
    "forge-three-way-partition-trace-pens",
    "forge-three-way-partition-trace-bug",
  ],
  commonBugs: [
    "Advancing mid after swapping with high skips an element nobody has looked at: [1,2,0] then ends as [1,0,2].",
    "Looping while mid < high leaves the last unseen element untested: [1,0] is never fixed.",
    "Forgetting to advance mid after a swap with low lets low overtake mid, and the invariant breaks.",
    "Starting high at size() instead of size() - 1 reads one past the end on the first 2.",
    "Counting the three values and rewriting the array is correct, but it takes two passes and cannot carry records along with their keys.",
  ],
};

/** CUR §4 #49 "pairwise comparator". Template equals content/problems/R9/banner-number/solution.cpp (tested). */
export const pairwiseOrderScroll: Scroll = {
  id: "pairwise-order",
  cur: 49,
  title: "Scroll of the Better Pair",
  region: "R9",
  blurb: "When no single key gives the order, ask which of two items should stand first when they are side by side, and let sort use that rule.",
  problemId: "banner-number",
  template: `class Solution {
public:
    string bannerNumber(const vector<int>& plates) {
        vector<string> parts;
        parts.reserve(plates.size());
        for (const int p : plates) parts.push_back(to_string(p));
        // a goes before b exactly when "ab" beats "ba". Equal-length strings compare like numbers.
        sort(parts.begin(), parts.end(), [](const string& a, const string& b) { return a + b > b + a; });

        // The biggest part leads, so a leading zero means every plate is 0.
        if (parts.front() == "0") return "0";
        string banner;
        for (const string& part : parts) banner += part;
        return banner;
    }
};
`,
  annotations: [
    { line: 4, note: "Work with text: the rule is about gluing digits together, and the final answer can have far more digits than any integer type holds." },
    { line: 5, note: "One string per plate, so reserve once and push_back never reallocates." },
    { line: 6, note: "Convert before sorting. Calling to_string inside the comparator would repeat the work O(n log n) times." },
    { line: 7, note: "ab and ba always have the same length, so comparing them as text gives the same result as comparing them as numbers, with no overflow." },
    { line: 8, note: "Strictly greater, never >=. For equal pairs both a + b > b + a and its mirror must be false, or sort's behaviour is undefined. The parameters are const references, so no string is copied per call." },
    { line: 11, note: "The largest part comes first. If that is 0, every plate is 0, and the answer is one 0 instead of a row of them." },
    { line: 13, note: "Join in sorted order. If any two neighbours were the wrong way round, swapping them would give a larger number: that exchange argument is why the sort is optimal." },
  ],
  traceCardIds: [
    "forge-pairwise-order-trace-basic",
    "forge-pairwise-order-trace-prefixes",
    "forge-pairwise-order-trace-text-order",
    "forge-pairwise-order-trace-zeros",
    "forge-pairwise-order-trace-ties",
  ],
  commonBugs: [
    "Sorting the numbers in descending order: 12 then 3 gives 123, but 312 is larger.",
    "Sorting the strings in descending text order: 30 is placed before 3, but 330 beats 303.",
    "Writing >= in the comparator breaks strict weak ordering: two equal plates each claim to go first, which is undefined behaviour in std::sort.",
    "Forgetting the all-zero case returns 000 instead of 0.",
    "Comparing stoi(a + b) overflows int: two ten-digit plates glue into twenty digits.",
  ],
};
