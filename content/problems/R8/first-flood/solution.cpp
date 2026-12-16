class Solution {
public:
    int firstFlooded(int n) {
        // Invariant: every chart below lo is dry, and chart hi is flooded.
        // Chart n is always flooded, so hi starts there and is never probed.
        int lo = 1;
        int hi = n;
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;  // lo <= mid < hi, and no int overflow
            if (isFlooded(mid)) {
                hi = mid;      // mid is flooded: the answer is mid or earlier
            } else {
                lo = mid + 1;  // mid is dry: the answer is after mid
            }
        }
        return lo;  // lo == hi: the first flooded chart
    }
};
