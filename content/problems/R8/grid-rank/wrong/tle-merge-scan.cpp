// Merges the n sorted rows by scanning every row's front for the smallest, k times.
// Correct, but O(k * n): about 1.7 * 10^9 steps for n = 1200 and k near n * n.
class Solution {
public:
    int gridRank(const vector<vector<int>>& grid, int k) {
        const int n = static_cast<int>(grid.size());
        vector<int> front(n, 0);
        int value = 0;
        for (int step = 0; step < k; ++step) {
            int best = -1;
            for (int r = 0; r < n; ++r) {
                if (front[r] < n && (best == -1 || grid[r][front[r]] < grid[best][front[best]])) best = r;
            }
            value = grid[best][front[best]++];
        }
        return value;
    }
};
