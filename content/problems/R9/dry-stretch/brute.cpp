class Solution {
public:
    int dryStretch(const vector<int>& wells) {
        int longest = 0;
        for (size_t i = 0; i < wells.size(); ++i) {
            // The next well along the road: the nearest one further on. A twin at the same spot comes first.
            int next = -1;
            for (size_t j = 0; j < wells.size(); ++j) {
                if (wells[j] > wells[i] && (next == -1 || wells[j] < next)) next = wells[j];
            }
            if (next != -1) longest = max(longest, next - wells[i]);
        }
        return longest;
    }
};
