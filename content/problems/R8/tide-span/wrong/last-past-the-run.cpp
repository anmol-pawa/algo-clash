// Forgets the "- 1": reports the first index after the run as the last index of the run.
class Solution {
public:
    vector<vector<int>> tideSpan(const vector<int>& readings, const vector<int>& queries) {
        vector<vector<int>> spans;
        for (const int h : queries) {
            const auto first = lower_bound(readings.begin(), readings.end(), h);
            if (first == readings.end() || *first != h) { spans.push_back({-1, -1}); continue; }
            const auto after = upper_bound(readings.begin(), readings.end(), h);
            spans.push_back({static_cast<int>(first - readings.begin()), static_cast<int>(after - readings.begin())});
        }
        return spans;
    }
};
