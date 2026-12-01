class Solution {
public:
    vector<int> shardOrder(vector<int>& shards) {
        vector<int> buffer(shards.size());  // one scratch array, reused by every merge
        mergeSort(shards, buffer, 0, static_cast<int>(shards.size()));
        return shards;
    }

private:
    // Sorts the half-open range [lo, hi). The recursion depth is about log2(n).
    void mergeSort(vector<int>& a, vector<int>& buffer, int lo, int hi) {
        if (hi - lo <= 1) return;  // zero or one element is already sorted
        const int mid = lo + (hi - lo) / 2;
        mergeSort(a, buffer, lo, mid);
        mergeSort(a, buffer, mid, hi);
        // Both halves are sorted: repeatedly take the smaller front. Ties take the left, so it is stable.
        int i = lo, j = mid, out = lo;
        while (i < mid && j < hi) buffer[out++] = (a[j] < a[i]) ? a[j++] : a[i++];
        while (i < mid) buffer[out++] = a[i++];
        while (j < hi) buffer[out++] = a[j++];
        copy(buffer.begin() + lo, buffer.begin() + hi, a.begin() + lo);
    }
};
