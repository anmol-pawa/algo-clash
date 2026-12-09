class Solution {
public:
    int gridRank(const vector<vector<int>>& grid, int k) {
        vector<int> levels;
        for (const auto& row : grid) levels.insert(levels.end(), row.begin(), row.end());
        sort(levels.begin(), levels.end());
        return levels[k - 1];
    }
};
