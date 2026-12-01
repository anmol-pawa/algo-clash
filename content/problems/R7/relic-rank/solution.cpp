class Solution {
public:
    int relicRank(vector<int>& relics, int k) {
        // In ascending order the k-th largest sits at index n - k.
        const int target = static_cast<int>(relics.size()) - k;
        int lo = 0;
        int hi = static_cast<int>(relics.size()) - 1;
        mt19937 rng(20261201);  // random pivots make adversarial orderings unlikely to hurt
        // Quickselect: recursion into one side only, written as a loop (it is a tail call).
        while (true) {
            const int pivot = relics[uniform_int_distribution<int>(lo, hi)(rng)];
            // Three-way partition of [lo, hi]:
            // [lo, lt) < pivot, [lt, gt] == pivot, (gt, hi] > pivot, [i, gt] still unseen.
            int lt = lo, i = lo, gt = hi;
            while (i <= gt) {
                if (relics[i] < pivot) swap(relics[lt++], relics[i++]);
                else if (relics[i] > pivot) swap(relics[i], relics[gt--]);
                else ++i;
            }
            if (target < lt) hi = lt - 1;
            else if (target > gt) lo = gt + 1;
            else return pivot;  // target lands inside the block of values equal to the pivot
        }
    }
};
