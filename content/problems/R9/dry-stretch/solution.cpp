class Solution {
public:
    int dryStretch(const vector<int>& wells) {
        const int n = static_cast<int>(wells.size());
        if (n < 2) return 0;
        const auto [lowIt, highIt] = minmax_element(wells.begin(), wells.end());
        const int first = *lowIt;
        const int last = *highIt;
        if (first == last) return 0;

        // The n - 1 gaps add up to last - first, so the largest is at least this (rounded up).
        const int width = (last - first + n - 2) / (n - 1);
        const int sections = (last - first) / width + 1;  // At most n.
        vector<int> lowest(sections, INT_MAX);
        vector<int> highest(sections, INT_MIN);
        for (const int well : wells) {
            const int s = (well - first) / width;
            lowest[s] = min(lowest[s], well);
            highest[s] = max(highest[s], well);
        }

        // Two wells in one section are less than `width` apart, so only gaps between sections count.
        int longest = 0;
        int previous = first;  // Highest well seen in the sections so far.
        for (int s = 0; s < sections; ++s) {
            if (lowest[s] == INT_MAX) continue;  // An empty section is part of a longer stretch.
            longest = max(longest, lowest[s] - previous);
            previous = highest[s];
        }
        return longest;
    }
};
