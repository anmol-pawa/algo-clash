class Solution {
public:
    long long toppledPillars(vector<int>& heights) {
        long long count = 0;
        for (size_t i = 0; i < heights.size(); ++i)
            for (size_t j = i + 1; j < heights.size(); ++j)
                if (heights[i] > heights[j]) ++count;
        return count;
    }
};
