// Wrong: rounds the section length down and pushes the overflow into the last section, which can then hide the answer.
class Solution {
public:
    int dryStretch(const vector<int>& wells) {
        const int n = static_cast<int>(wells.size());
        if (n < 2) return 0;
        const int first = *min_element(wells.begin(), wells.end());
        const int last = *max_element(wells.begin(), wells.end());
        const int width = max(1, (last - first) / (n - 1));
        vector<int> lowest(n, INT_MAX);
        vector<int> highest(n, INT_MIN);
        for (const int well : wells) {
            const int s = min(n - 1, (well - first) / width);
            lowest[s] = min(lowest[s], well);
            highest[s] = max(highest[s], well);
        }
        int longest = 0;
        int previous = first;
        for (int s = 0; s < n; ++s) {
            if (lowest[s] == INT_MAX) continue;
            longest = max(longest, lowest[s] - previous);
            previous = highest[s];
        }
        return longest;
    }
};
