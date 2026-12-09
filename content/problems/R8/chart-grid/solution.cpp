class Solution {
public:
    vector<vector<int>> chartGrid(const vector<vector<int>>& chart, const vector<int>& queries) {
        const int rows = static_cast<int>(chart.size());
        const int cols = static_cast<int>(chart[0].size());
        vector<vector<int>> answers;
        answers.reserve(queries.size());
        for (const int depth : queries) {
            // Treat the grid as one sorted list of rows * cols cells: cell k is chart[k / cols][k % cols].
            // Lower-bound search over the half-open range [lo, hi).
            int lo = 0;
            int hi = rows * cols;
            while (lo < hi) {
                const int mid = lo + (hi - lo) / 2;
                if (chart[mid / cols][mid % cols] < depth) lo = mid + 1;
                else hi = mid;
            }
            if (lo < rows * cols && chart[lo / cols][lo % cols] == depth) answers.push_back({lo / cols, lo % cols});
            else answers.push_back({-1, -1});
        }
        return answers;
    }
};
