// Picks the row as the last one whose first depth is <= the query, but
// searches it with an off-by-one bound that skips its last column.
class Solution {
public:
    vector<vector<int>> chartGrid(const vector<vector<int>>& chart, const vector<int>& queries) {
        const int rows = static_cast<int>(chart.size());
        const int cols = static_cast<int>(chart[0].size());
        vector<vector<int>> answers;
        for (const int depth : queries) {
            int lo = 0;
            int hi = rows - 1;
            while (lo < hi) {
                const int mid = lo + (hi - lo + 1) / 2;
                if (chart[mid][0] <= depth) lo = mid;
                else hi = mid - 1;
            }
            const int r = lo;
            const auto it = lower_bound(chart[r].begin(), chart[r].end() - 1, depth);
            if (it != chart[r].end() - 1 && *it == depth) answers.push_back({r, static_cast<int>(it - chart[r].begin())});
            else answers.push_back({-1, -1});
        }
        return answers;
    }
};
