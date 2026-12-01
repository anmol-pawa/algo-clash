class Solution {
public:
    long long toppledPillars(vector<int>& heights) {
        // Wrong for this size: checks all n(n-1)/2 pairs, about 2 * 10^10 when n = 2 * 10^5.
        long long count = 0;
        for (size_t i = 0; i < heights.size(); ++i)
            for (size_t j = i + 1; j < heights.size(); ++j)
                if (heights[i] > heights[j]) ++count;
        return count;
    }
};
