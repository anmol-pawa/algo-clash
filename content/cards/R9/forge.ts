import type { Card } from "@/lib/cards/types";

/** Trace-tier questions for the R9 Forge scrolls (GDD §6.4). Outputs are computed by g++; each program embeds the scroll's template. */
const HERDS = `#include <iostream>
#include <utility>
#include <vector>
using namespace std;

class Solution {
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

void show(const vector<int>& line) {
    for (size_t i = 0; i < line.size(); ++i) cout << (i == 0 ? "" : " ") << line[i];
    cout << "\\n";
}
`;

const BANNER = `#include <algorithm>
#include <functional>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Solution {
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
`;

const tag = (scroll: string) => ["forge", scroll, "trace"];

export const forgeR9Cards: Card[] = [
  {
    id: "forge-three-way-partition-trace-basic", kind: "trace", region: "R9", tags: tag("three-way-partition"),
    prompt: "One call on a mixed line. What is printed?",
    code: `${HERDS}
int main() {
    vector<int> line = {1, 2, 0, 2, 1, 0, 1};
    Solution().threeHerds(line);
    show(line);
}
`,
    explanation: "The method changes the vector itself. The line has two 0s, three 1s and two 2s, and they end up in that order. Output: 0 0 1 1 1 2 2.",
  },
  {
    id: "forge-three-way-partition-trace-edges", kind: "trace", region: "R9", tags: tag("three-way-partition"),
    prompt: "Three small lines, one output line each. What is printed?",
    code: `${HERDS}
int main() {
    vector<vector<int>> lines = {{2}, {1, 0}, {2, 2, 0}};
    for (vector<int>& line : lines) {
        Solution().threeHerds(line);
        show(line);
    }
}
`,
    explanation: "A single animal is one round: mid == high == 0 still enters the loop. In [1,0] the last round also has mid == high, which is why the test is <= and not <. In [2,2,0] the first swap brings the 0 to the front, where it is tested next. Output: 2, then 0 1, then 0 2 2.",
  },
  {
    id: "forge-three-way-partition-trace-steps", kind: "trace", region: "R9", tags: tag("three-way-partition"),
    prompt: "This copy of the loop prints low, mid, high and the line before each round. What is printed?",
    code: `${HERDS}
// The same loop as threeHerds, printing the pointers and the line before each round.
void traced(vector<int>& line) {
    int low = 0;
    int mid = 0;
    int high = static_cast<int>(line.size()) - 1;
    while (mid <= high) {
        cout << low << ' ' << mid << ' ' << high << " | ";
        show(line);
        if (line[mid] == 0) swap(line[low++], line[mid++]);
        else if (line[mid] == 1) ++mid;
        else swap(line[mid], line[high--]);
    }
    cout << "end | ";
    show(line);
}

int main() {
    vector<int> line = {2, 0, 1};
    traced(line);
}
`,
    explanation: "Round 1 sees a 2: it trades places with the 1 at the back, and only high moves. Round 2 looks at that new arrival, a 1, so mid moves on. Round 3 sees a 0: it swaps with the 1 at low, and low and mid both move, so mid passes high. Output: 0 0 2 | 2 0 1, then 0 0 1 | 1 0 2, then 0 1 1 | 1 0 2, then end | 0 1 2.",
  },
  {
    id: "forge-three-way-partition-trace-pens", kind: "trace", region: "R9", tags: tag("three-way-partition"),
    prompt: "This copy counts its rounds and then prints the sizes of the three pens. What is printed?",
    code: `${HERDS}
int main() {
    vector<int> line = {2, 1, 1, 0, 2, 0, 1, 1};
    int low = 0;
    int mid = 0;
    int high = static_cast<int>(line.size()) - 1;
    int rounds = 0;
    while (mid <= high) {
        ++rounds;
        if (line[mid] == 0) swap(line[low++], line[mid++]);
        else if (line[mid] == 1) ++mid;
        else swap(line[mid], line[high--]);
    }
    const int n = static_cast<int>(line.size());
    cout << rounds << ": " << low << ' ' << mid - low << ' ' << n - mid << "\\n";
}
`,
    explanation: "Every round shrinks the unseen part [mid, high] by exactly one, either from the left or from the right, so eight animals take eight rounds: O(n). At the end the pens are [0, low), [low, mid) and [mid, n), with two 0s, four 1s and two 2s. Output: 8: 2 4 2.",
  },
  {
    id: "forge-three-way-partition-trace-bug", kind: "trace", region: "R9", tags: tag("three-way-partition"),
    prompt: "This version has a bug: it also advances mid after a swap with the back. What is printed?",
    code: `${HERDS}
void buggy(vector<int>& line) {
    int low = 0;
    int mid = 0;
    int high = static_cast<int>(line.size()) - 1;
    while (mid <= high) {
        if (line[mid] == 0) swap(line[low++], line[mid++]);
        else if (line[mid] == 1) ++mid;
        else swap(line[mid++], line[high--]);
    }
}

int main() {
    vector<int> line = {1, 2, 0};
    vector<int> same = line;
    buggy(line);
    show(line);
    Solution().threeHerds(same);
    show(same);
}
`,
    explanation: "The 1 stays. The 2 swaps with the 0 at the back, giving [1,0,2]. The buggy loop now steps past that 0 without testing it, and mid = 2 is beyond high = 1, so it stops. The correct loop tests the 0 and swaps it to the front. Output: 1 0 2, then 0 1 2.",
  },
  {
    id: "forge-pairwise-order-trace-basic", kind: "trace", region: "R9", tags: tag("pairwise-order"),
    prompt: "Four plates. What is printed?",
    code: `${BANNER}
int main() {
    cout << Solution().bannerNumber({4, 41, 9, 45}) << "\\n";
}
`,
    explanation: "9 leads. 45 goes before 4 because 454 beats 445, and 4 goes before 41 because 441 beats 414. The order is 9, 45, 4, 41. Output: 945441.",
  },
  {
    id: "forge-pairwise-order-trace-prefixes", kind: "trace", region: "R9", tags: tag("pairwise-order"),
    prompt: "Plates that are prefixes of each other. What is printed?",
    code: `${BANNER}
int main() {
    cout << Solution().bannerNumber({1, 12, 121, 2}) << "\\n";
}
`,
    explanation: "2 leads. 12 goes before 121 because 12121 beats 12112, and 121 goes before 1 because 1211 beats 1121. The order is 2, 12, 121, 1. Output: 2121211.",
  },
  {
    id: "forge-pairwise-order-trace-text-order", kind: "trace", region: "R9", tags: tag("pairwise-order"),
    prompt: "First the plates in descending text order, then the scroll's answer. What is printed?",
    code: `${BANNER}
int main() {
    vector<string> parts = {"3", "30", "34"};
    sort(parts.begin(), parts.end(), greater<string>());
    for (const string& part : parts) cout << part;
    cout << ' ' << Solution().bannerNumber({3, 30, 34}) << "\\n";
}
`,
    explanation: "As text, a string is larger than its own prefix, so descending order is 34, 30, 3 and shows 34303. The pair rule compares 330 with 303 and puts 3 before 30, which shows 34330, a larger number. Output: 34303 34330.",
  },
  {
    id: "forge-pairwise-order-trace-zeros", kind: "trace", region: "R9", tags: tag("pairwise-order"),
    prompt: "Plates with zeros. What is printed?",
    code: `${BANNER}
int main() {
    cout << Solution().bannerNumber({0, 0, 0}) << ' ' << Solution().bannerNumber({0, 10, 0}) << "\\n";
}
`,
    explanation: "All zeros: the leading part is 0, so the early return gives a single 0. With a 10 among them, 10 leads because 100 beats 010, and both zeros still hang behind it because every plate must be used. Output: 0 1000.",
  },
  {
    id: "forge-pairwise-order-trace-ties", kind: "trace", region: "R9", tags: tag("pairwise-order"),
    prompt: "The strict rule and a >= version, each asked about 12 and 1212 in both orders. What is printed?",
    code: `${BANNER}
int main() {
    const auto strict = [](const string& a, const string& b) { return a + b > b + a; };
    const auto loose = [](const string& a, const string& b) { return a + b >= b + a; };
    cout << strict("12", "1212") << strict("1212", "12") << ' ' << loose("12", "1212") << loose("1212", "12") << "\\n";
}
`,
    explanation: "Both orders glue into 121212, so neither plate has to go first. The strict rule says false both ways, which sort reads as a tie. The >= rule says true both ways: each plate must go before the other, which is not a valid ordering, and passing it to std::sort is undefined behaviour. Output: 00 11.",
  },
];
