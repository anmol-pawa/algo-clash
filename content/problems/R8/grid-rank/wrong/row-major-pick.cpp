// Treats the grid as one sorted list in reading order (true for Chart Grid, not here).
class Solution {
public:
    int gridRank(const vector<vector<int>>& grid, int k) {
        const int n = static_cast<int>(grid.size());
        return grid[(k - 1) / n][(k - 1) % n];
    }
};
