class Solution {
public:
    vector<int> shardOrder(vector<int>& shards) {
        vector<int> buffer(shards.size());
        mergeSort(shards, buffer, 0, (int)shards.size());
        return shards;
    }

private:
    void mergeSort(vector<int>& a, vector<int>& buffer, int lo, int hi) {
        // Wrong: a two-element range is not sorted yet, but this base case returns it as is.
        if (hi - lo <= 2) return;
        const int mid = lo + (hi - lo) / 2;
        mergeSort(a, buffer, lo, mid);
        mergeSort(a, buffer, mid, hi);
        int i = lo, j = mid, out = lo;
        while (i < mid && j < hi) buffer[out++] = (a[j] < a[i]) ? a[j++] : a[i++];
        while (i < mid) buffer[out++] = a[i++];
        while (j < hi) buffer[out++] = a[j++];
        copy(buffer.begin() + lo, buffer.begin() + hi, a.begin() + lo);
    }
};
