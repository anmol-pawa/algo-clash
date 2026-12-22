// Checks every pair: correct, but about 5 * 10^9 pairs for 100000 crossings.
class Solution {
public:
    int bridgeClash(const vector<vector<int>>& crossings) {
        int earliest = -1;
        for (size_t i = 0; i < crossings.size(); ++i) {
            for (size_t j = i + 1; j < crossings.size(); ++j) {
                const int from = max(crossings[i][0], crossings[j][0]);
                const int to = min(crossings[i][1], crossings[j][1]);
                if (from < to && (earliest == -1 || from < earliest)) earliest = from;
            }
        }
        return earliest;
    }
};
