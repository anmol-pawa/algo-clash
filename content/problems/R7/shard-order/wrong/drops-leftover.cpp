class Solution {
public:
    vector<int> shardOrder(vector<int>& shards) {
        vector<int> buffer(shards.size());
        mergeSort(shards, buffer, 0, (int)shards.size());
        return shards;
    }

private:
    void mergeSort(vector<int>& a, vector<int>& buffer, int lo, int hi) {
        if (hi - lo <= 1) return;
        const int mid = lo + (hi - lo) / 2;
        mergeSort(a, buffer, lo, mid);
        mergeSort(a, buffer, mid, hi);
        int i = lo, j = mid, out = lo;
        while (i < mid && j < hi) buffer[out++] = (a[j] < a[i]) ? a[j++] : a[i++];
        // Wrong: only the right half's leftovers are copied; the left half's are lost.
        while (j < hi) buffer[out++] = a[j++];
        copy(buffer.begin() + lo, buffer.begin() + out, a.begin() + lo);
    }
};
