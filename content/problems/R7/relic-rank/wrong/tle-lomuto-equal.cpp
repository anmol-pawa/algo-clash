class Solution {
public:
    int relicRank(vector<int>& relics, int k) {
        const int target = (int)relics.size() - k;
        int lo = 0, hi = (int)relics.size() - 1;
        mt19937 rng(7);
        while (lo < hi) {
            // Wrong (too slow): a two-way Lomuto partition sends every value equal to the pivot to
            // one side, so an array of equal values shrinks by one element per round: O(n^2).
            swap(relics[uniform_int_distribution<int>(lo, hi)(rng)], relics[hi]);
            const int pivot = relics[hi];
            int store = lo;
            for (int i = lo; i < hi; ++i)
                if (relics[i] <= pivot) swap(relics[i], relics[store++]);
            swap(relics[store], relics[hi]);
            if (store == target) return relics[store];
            if (store < target) lo = store + 1;
            else hi = store - 1;
        }
        return relics[lo];
    }
};
