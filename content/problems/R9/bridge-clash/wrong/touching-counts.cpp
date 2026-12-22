// Uses <=, so a caravan that steps on as another steps off is reported as a clash.
class Solution {
public:
    int bridgeClash(const vector<vector<int>>& crossings) {
        vector<vector<int>> order = crossings;
        sort(order.begin(), order.end());
        for (size_t i = 1; i < order.size(); ++i) {
            if (order[i][0] <= order[i - 1][1]) return order[i][0];
        }
        return -1;
    }
};
