class Solution {
public:
    vector<int> turnedCharts(const vector<int>& marks, const vector<int>& queries) {
        vector<int> found;
        for (const int h : queries) {
            int at = -1;
            for (int i = 0; i < static_cast<int>(marks.size()); ++i)
                if (marks[i] == h) at = i;
            found.push_back(at);
        }
        return found;
    }
};
