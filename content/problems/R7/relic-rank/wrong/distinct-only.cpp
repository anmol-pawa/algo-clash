class Solution {
public:
    int relicRank(vector<int>& relics, int k) {
        // Wrong: a set drops duplicates, so this ranks distinct values. It can also run off the end.
        set<int, greater<int>> distinct(relics.begin(), relics.end());
        auto it = distinct.begin();
        for (int i = 1; i < k && next(it) != distinct.end(); ++i) ++it;
        return *it;
    }
};
