// Wrong: compares wells that are next to each other in the list, not along the road.
class Solution {
public:
    int dryStretch(const vector<int>& wells) {
        int longest = 0;
        for (size_t i = 1; i < wells.size(); ++i) longest = max(longest, abs(wells[i] - wells[i - 1]));
        return longest;
    }
};
