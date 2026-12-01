class Solution {
public:
    vector<int> shardOrder(vector<int>& shards) {
        quickSort(shards, 0, (int)shards.size() - 1);
        return shards;
    }

private:
    // Wrong (too slow): the first element as pivot splits sorted input into sizes 0 and n - 1,
    // so the work is O(n^2) and the recursion is n deep.
    void quickSort(vector<int>& a, int lo, int hi) {
        if (lo >= hi) return;
        const int pivot = a[lo];
        int store = lo;
        for (int i = lo + 1; i <= hi; ++i)
            if (a[i] < pivot) swap(a[++store], a[i]);
        swap(a[lo], a[store]);
        quickSort(a, lo, store - 1);
        quickSort(a, store + 1, hi);
    }
};
