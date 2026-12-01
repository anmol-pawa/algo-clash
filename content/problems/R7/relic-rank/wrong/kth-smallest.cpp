class Solution {
public:
    int relicRank(vector<int>& relics, int k) {
        // Wrong: index k - 1 of the ascending order is the k-th smallest, not the k-th largest.
        nth_element(relics.begin(), relics.begin() + (k - 1), relics.end());
        return relics[k - 1];
    }
};
