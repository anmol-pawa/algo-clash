// The staircase walk from the top-right corner (the method for grids sorted only
// by row and by column). Correct, but O(m + n) per query, which is O(q * n) on a
// single long row.
class Solution {
public:
    vector<vector<int>> chartGrid(const vector<vector<int>>& chart, const vector<int>& queries) {
        const int rows = static_cast<int>(chart.size());
        const int cols = static_cast<int>(chart[0].size());
        vector<vector<int>> answers;
        for (const int depth : queries) {
            int r = 0;
            int c = cols - 1;
            vector<int> found = {-1, -1};
            while (r < rows && c >= 0) {
                if (chart[r][c] == depth) { found = {r, c}; break; }
                if (chart[r][c] > depth) --c;
                else ++r;
            }
            answers.push_back(found);
        }
        return answers;
    }
};
