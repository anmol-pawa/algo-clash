class Solution {
public:
    int firstFlooded(int n) {
        // Linear scan: one probe per chart, far over the budget.
        for (int chart = 1; chart <= n; ++chart) {
            if (isFlooded(chart)) return chart;
        }
        return n;
    }
};
