// Converts the flat index with the row count instead of the column count,
// which only happens to work when the grid is square.
class Solution {
public:
    vector<vector<int>> chartGrid(const vector<vector<int>>& chart, const vector<int>& queries) {
        const int rows = static_cast<int>(chart.size());
        const int cols = static_cast<int>(chart[0].size());
        vector<vector<int>> answers;
        for (const int depth : queries) {
            int lo = 0;
            int hi = rows * cols;
            while (lo < hi) {
                const int mid = lo + (hi - lo) / 2;
                const int r = min(mid / rows, rows - 1);
                const int c = mid % rows < cols ? mid % rows : cols - 1;
                if (chart[r][c] < depth) lo = mid + 1;
                else hi = mid;
            }
            const int r = min(lo / rows, rows - 1);
            const int c = lo % rows < cols ? lo % rows : cols - 1;
            if (lo < rows * cols && chart[r][c] == depth) answers.push_back({r, c});
            else answers.push_back({-1, -1});
        }
        return answers;
    }
};
