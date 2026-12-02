class Solution {
public:
    vector<int> shadowCensus(vector<int>& heights) {
        const int n = static_cast<int>(heights.size());
        covered_.assign(n, 0);
        buffer_.resize(n);
        sortAndCount(heights, 0, n);
        return covered_;
    }

private:
    vector<int> covered_;
    vector<int> buffer_;

    // Wrong: sorts the values themselves and credits the count to the slot l, which after
    // the inner sorts no longer holds the statue that started there.
    void sortAndCount(vector<int>& h, int lo, int hi) {
        if (hi - lo <= 1) return;
        const int mid = lo + (hi - lo) / 2;
        sortAndCount(h, lo, mid);
        sortAndCount(h, mid, hi);
        int l = lo, r = mid, out = lo;
        while (l < mid && r < hi) {
            if (h[l] <= h[r]) {
                covered_[l] += r - mid;
                buffer_[out++] = h[l++];
            } else {
                buffer_[out++] = h[r++];
            }
        }
        while (l < mid) {
            covered_[l] += r - mid;
            buffer_[out++] = h[l++];
        }
        while (r < hi) buffer_[out++] = h[r++];
        copy(buffer_.begin() + lo, buffer_.begin() + hi, h.begin() + lo);
    }
};
