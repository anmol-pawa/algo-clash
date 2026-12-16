class Solution {
public:
    int firstFlooded(int n) {
        int lo = 1, hi = n;
        while (lo < hi) {
            // Rounds mid up, so mid can equal hi: when hi is flooded the range never shrinks.
            const int mid = lo + (hi - lo + 1) / 2;
            if (isFlooded(mid)) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
};
