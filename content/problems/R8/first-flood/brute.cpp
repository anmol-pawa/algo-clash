class Solution {
public:
    int firstFlooded(int n) {
        // Ask about every chart in order; correct, but uses up to n - 1 probes.
        for (int chart = 1; chart < n; ++chart) {
            if (isFlooded(chart)) return chart;
        }
        return n;
    }
};
