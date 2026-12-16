class Solution {
public:
    int firstFlooded(int n) {
        int lo = 1, hi = n;
        while (lo < hi) {
            // lo + hi overflows int once both are above 2^30.
            const int mid = (lo + hi) / 2;
            if (isFlooded(mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
};
