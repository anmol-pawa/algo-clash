// Only checks that lower_bound stayed inside the array, not that it landed on h.
class Solution {
public:
    vector<vector<int>> tideSpan(const vector<int>& readings, const vector<int>& queries) {
        vector<vector<int>> spans;
        for (const int h : queries) {
            const auto first = lower_bound(readings.begin(), readings.end(), h);
            if (first == readings.end()) { spans.push_back({-1, -1}); continue; }
            const auto after = upper_bound(readings.begin(), readings.end(), h);
            spans.push_back({static_cast<int>(first - readings.begin()), static_cast<int>(after - readings.begin()) - 1});
        }
        return spans;
    }
};
