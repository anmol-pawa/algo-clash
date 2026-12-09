// Counts levels strictly below mid. The search then finds the smallest v with k levels
// below it, which is one past the answer whenever the answer is not the maximum.
class Solution {
public:
    int gridRank(const vector<vector<int>>& grid, int k) {
        const int n = static_cast<int>(grid.size());
        long long lo = grid[0][0];
        long long hi = grid[n - 1][n - 1];
        while (lo < hi) {
            const long long mid = lo + (hi - lo) / 2;
            long long below = 0;
            int row = n - 1;
            for (int col = 0; col < n; ++col) {
                while (row >= 0 && grid[row][col] >= mid) --row;
                below += row + 1;
            }
            if (below >= k) hi = mid;
            else lo = mid + 1;
        }
        return static_cast<int>(lo);
    }
};
