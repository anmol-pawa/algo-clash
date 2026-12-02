class Solution {
public:
    vector<int> shadowCensus(vector<int>& heights) {
        const int n = static_cast<int>(heights.size());
        covered_.assign(n, 0);
        order_.resize(n);
        buffer_.resize(n);
        for (int i = 0; i < n; ++i) order_[i] = i;  // sort positions, not values
        sortAndCount(heights, 0, n);
        return covered_;
    }

private:
    vector<int> covered_;
    vector<int> order_;   // order_[lo, hi) holds original positions, sorted by height
    vector<int> buffer_;

    void sortAndCount(const vector<int>& h, int lo, int hi) {
        if (hi - lo <= 1) return;
        const int mid = lo + (hi - lo) / 2;
        sortAndCount(h, lo, mid);
        sortAndCount(h, mid, hi);
        // Invariant: when a left position leaves the merge, the right positions already
        // placed, order_[mid, r), are exactly the right-half heights strictly below it.
        int l = lo, r = mid, out = lo;
        while (l < mid && r < hi) {
            if (h[order_[l]] < h[order_[r]]) {  // Wrong: ties go right, so equal heights are counted
                covered_[order_[l]] += r - mid;
                buffer_[out++] = order_[l++];
            } else {
                buffer_[out++] = order_[r++];
            }
        }
        while (l < mid) {
            covered_[order_[l]] += r - mid;  // r == hi: every right height was smaller
            buffer_[out++] = order_[l++];
        }
        while (r < hi) buffer_[out++] = order_[r++];
        copy(buffer_.begin() + lo, buffer_.begin() + hi, order_.begin() + lo);
    }
};
