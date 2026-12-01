class Solution {
public:
    long long toppledPillars(vector<int>& heights) {
        // Wrong for this size: each shift of insertion sort fixes one inversion, so it does
        // exactly as many steps as the answer, up to n(n-1)/2.
        long long count = 0;
        for (size_t i = 1; i < heights.size(); ++i) {
            const int value = heights[i];
            size_t j = i;
            while (j > 0 && heights[j - 1] > value) {
                heights[j] = heights[j - 1];
                --j;
                ++count;
            }
            heights[j] = value;
        }
        return count;
    }
};
