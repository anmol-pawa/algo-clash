class Solution {
public:
    vector<vector<int>> chartGrid(const vector<vector<int>>& chart, const vector<int>& queries) {
        vector<vector<int>> answers;
        for (const int depth : queries) {
            vector<int> found = {-1, -1};
            for (int r = 0; r < static_cast<int>(chart.size()); ++r)
                for (int c = 0; c < static_cast<int>(chart[r].size()); ++c)
                    if (chart[r][c] == depth) found = {r, c};
            answers.push_back(found);
        }
        return answers;
    }
};
