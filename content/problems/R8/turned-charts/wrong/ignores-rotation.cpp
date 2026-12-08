// A plain binary search over the whole catalogue, as if it were never turned.
class Solution {
public:
    vector<int> turnedCharts(const vector<int>& marks, const vector<int>& queries) {
        vector<int> found;
        for (const int h : queries) {
            const auto it = lower_bound(marks.begin(), marks.end(), h);
            found.push_back(it != marks.end() && *it == h ? static_cast<int>(it - marks.begin()) : -1);
        }
        return found;
    }
};
