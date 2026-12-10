// Merges the two prefixes up to the middle for every question: O(m + n) per query, about 10^10 steps on the perf tests.
class Solution {
public:
    vector<double> twinTides(const vector<int>& east, const vector<int>& west, const vector<vector<int>>& queries) {
        vector<double> medians;
        for (const auto& q : queries) {
            const int m = q[0], n = q[1], total = m + n;
            int i = 0, j = 0, prev = 0, cur = 0;
            for (int taken = 0; taken <= total / 2; ++taken) {
                prev = cur;
                if (j >= n || (i < m && east[i] <= west[j])) cur = east[i++];
                else cur = west[j++];
            }
            if (total % 2 == 1) medians.push_back(cur);
            else medians.push_back((static_cast<double>(prev) + cur) / 2.0);
        }
        return medians;
    }
};
