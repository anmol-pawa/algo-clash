// Sorts by end time: it notices that some clash exists, but reports the wrong moment (on [1,10],[2,3] it says 1).
class Solution {
public:
    int bridgeClash(const vector<vector<int>>& crossings) {
        vector<vector<int>> order = crossings;
        sort(order.begin(), order.end(), [](const vector<int>& a, const vector<int>& b) { return a[1] < b[1]; });
        for (size_t i = 1; i < order.size(); ++i) {
            if (order[i][0] < order[i - 1][1]) return order[i][0];
        }
        return -1;
    }
};
