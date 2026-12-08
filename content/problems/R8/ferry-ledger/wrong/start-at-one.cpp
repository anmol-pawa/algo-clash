// Starts the search at capacity 1 and lets an overweight crate sail alone,
// so a capacity below the heaviest crate can look feasible.
class Solution {
public:
    long long ferryLedger(const vector<int>& crates, int days) {
        long long lo = 1;
        long long hi = accumulate(crates.begin(), crates.end(), 0LL);
        while (lo < hi) {
            const long long mid = lo + (hi - lo) / 2;
            int crossings = 1;
            long long load = 0;
            for (const int w : crates) {
                if (load > 0 && load + w > mid) { ++crossings; load = 0; }
                load += w;
            }
            if (crossings <= days) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
};
