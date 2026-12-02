class Solution {
public:
    long long shatteredMirrors(vector<int>& shards, int k) {
        k_ = k;
        buffer_.assign(shards.size(), 0);
        return sortAndCount(shards, 0, static_cast<int>(shards.size()));
    }

private:
    long long k_ = 1;
    vector<int> buffer_;

    long long sortAndCount(vector<int>& a, int lo, int hi) {
        if (hi - lo <= 1) return 0;
        const int mid = lo + (hi - lo) / 2;
        long long count = sortAndCount(a, lo, mid) + sortAndCount(a, mid, hi);
        // Wrong: reuses the inversion-count merge. The merge order follows the counting
        // condition, so for k > 1 the merged run is not sorted and later counts are off.
        int i = lo, r = mid, out = lo;
        while (i < mid && r < hi) {
            if (a[i] > k_ * a[r]) {
                count += mid - i;
                buffer_[out++] = a[r++];
            } else {
                buffer_[out++] = a[i++];
            }
        }
        while (i < mid) buffer_[out++] = a[i++];
        while (r < hi) buffer_[out++] = a[r++];
        copy(buffer_.begin() + lo, buffer_.begin() + hi, a.begin() + lo);
        return count;
    }
};
