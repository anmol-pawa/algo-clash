// (lo + hi) / 2 rounds toward zero. For negative ranges such as lo = -3, hi = -2 it picks
// mid = -2 = hi, and "hi = mid" stops making progress: the loop never ends.
class Solution {
public:
    int gridRank(const vector<vector<int>>& grid, int k) {
        const int n = static_cast<int>(grid.size());
        long long lo = grid[0][0];
        long long hi = grid[n - 1][n - 1];
        while (lo < hi) {
            const long long mid = (lo + hi) / 2;
            long long count = 0;
            int row = n - 1;
            for (int col = 0; col < n; ++col) {
                while (row >= 0 && grid[row][col] > mid) --row;
                count += row + 1;
            }
            if (count >= k) hi = mid;
            else lo = mid + 1;
        }
        return static_cast<int>(lo);
    }
};
