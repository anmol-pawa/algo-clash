class Solution {
public:
    int relicRank(vector<int>& relics, int k) {
        vector<int> sorted(relics);
        sort(sorted.begin(), sorted.end(), greater<int>());
        return sorted[k - 1];
    }
};
