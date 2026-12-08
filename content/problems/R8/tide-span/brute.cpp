class Solution {
public:
    vector<vector<int>> tideSpan(const vector<int>& readings, const vector<int>& queries) {
        vector<vector<int>> spans;
        for (const int h : queries) {
            int first = -1, last = -1;
            for (int i = 0; i < static_cast<int>(readings.size()); ++i) {
                if (readings[i] == h) {
                    if (first == -1) first = i;
                    last = i;
                }
            }
            spans.push_back({first, last});
        }
        return spans;
    }
};
