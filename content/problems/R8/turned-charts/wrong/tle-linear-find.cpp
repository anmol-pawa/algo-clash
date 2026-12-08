// One linear scan per query: O(n * q).
class Solution {
public:
    vector<int> turnedCharts(const vector<int>& marks, const vector<int>& queries) {
        vector<int> found;
        for (const int h : queries) {
            const auto it = find(marks.begin(), marks.end(), h);
            found.push_back(it == marks.end() ? -1 : static_cast<int>(it - marks.begin()));
        }
        return found;
    }
};
