class Solution {
public:
    int relicRank(vector<int>& relics, int k) {
        // Wrong (too slow): pull out the maximum k times. O(n * k).
        int best = 0;
        for (int round = 0; round < k; ++round) {
            int at = 0;
            for (int i = 1; i < (int)relics.size(); ++i)
                if (relics[i] > relics[at]) at = i;
            best = relics[at];
            relics[at] = relics.back();
            relics.pop_back();
        }
        return best;
    }
};
