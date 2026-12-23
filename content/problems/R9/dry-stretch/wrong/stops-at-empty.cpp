// Wrong: compares each section only with the one right after it, so a stretch across an empty section is missed.
class Solution {
public:
    int dryStretch(const vector<int>& wells) {
        const int n = static_cast<int>(wells.size());
        if (n < 2) return 0;
        const int first = *min_element(wells.begin(), wells.end());
        const int last = *max_element(wells.begin(), wells.end());
        if (first == last) return 0;
        const int width = (last - first + n - 2) / (n - 1);
        const int sections = (last - first) / width + 1;
        vector<int> lowest(sections, INT_MAX);
        vector<int> highest(sections, INT_MIN);
        for (const int well : wells) {
            const int s = (well - first) / width;
            lowest[s] = min(lowest[s], well);
            highest[s] = max(highest[s], well);
        }
        int longest = 0;
        for (int s = 1; s < sections; ++s) {
            if (lowest[s] == INT_MAX || highest[s - 1] == INT_MIN) continue;
            longest = max(longest, lowest[s] - highest[s - 1]);
        }
        return longest;
    }
};
