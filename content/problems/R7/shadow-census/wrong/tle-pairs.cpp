class Solution {
public:
    vector<int> shadowCensus(vector<int>& heights) {
        const size_t n = heights.size();
        // Too slow: about 5 * 10^9 pair checks when n = 10^5.
        vector<int> covered(n, 0);
        for (size_t i = 0; i < n; ++i)
            for (size_t j = i + 1; j < n; ++j)
                if (heights[j] < heights[i]) ++covered[i];
        return covered;
    }
};
