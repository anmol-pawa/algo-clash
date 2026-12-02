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

    // Sorts a[lo, hi) ascending and returns the number of shattering pairs inside it.
    long long sortAndCount(vector<int>& a, int lo, int hi) {
        if (hi - lo <= 1) return 0;
        const int mid = lo + (hi - lo) / 2;
        long long count = sortAndCount(a, lo, mid) + sortAndCount(a, mid, hi);

        // Counting pass. Both halves are sorted, so as a[i] grows, the right elements with
        // k * a[j] < a[i] form a growing prefix [mid, j): j never moves back.
        int j = mid;
        for (int i = lo; i < mid; ++i) {
            while (j < hi && a[i] / k_ > a[j]) ++j;  // Wrong: integer division floors away the remainder
            count += j - mid;
        }

        // Merge pass: a plain merge by value, independent of the counting condition.
        int i = lo, r = mid, out = lo;
        while (i < mid && r < hi) buffer_[out++] = (a[i] <= a[r]) ? a[i++] : a[r++];
        while (i < mid) buffer_[out++] = a[i++];
        while (r < hi) buffer_[out++] = a[r++];
        copy(buffer_.begin() + lo, buffer_.begin() + hi, a.begin() + lo);
        return count;
    }
};
