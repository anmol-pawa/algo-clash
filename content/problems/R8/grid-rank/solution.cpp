class Solution {
public:
    int gridRank(const vector<vector<int>>& grid, int k) {
        const int n = static_cast<int>(grid.size());
        // Search over values. The answer is the smallest v with at least k levels <= v,
        // and that v is always a level in the grid. long long: hi - lo can reach 2 * 10^9.
        long long lo = grid[0][0];
        long long hi = grid[n - 1][n - 1];
        while (lo < hi) {
            const long long mid = lo + (hi - lo) / 2;  // hi - lo >= 0, so this rounds down even below zero
            if (countAtMost(grid, mid) >= k) hi = mid;
            else lo = mid + 1;
        }
        return static_cast<int>(lo);
    }

private:
    // Staircase walk from the bottom-left corner in O(n). In column `col`, rows 0..row are <= v.
    static long long countAtMost(const vector<vector<int>>& grid, long long v) {
        const int n = static_cast<int>(grid.size());
        long long count = 0;
        int row = n - 1;
        for (int col = 0; col < n; ++col) {
            while (row >= 0 && grid[row][col] > v) --row;  // columns grow downwards, so the cut only rises
            count += row + 1;
        }
        return count;
    }
};
