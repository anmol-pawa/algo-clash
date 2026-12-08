class Solution {
public:
    long long ferryLedger(const vector<int>& crates, int days) {
        // Below the heaviest crate nothing works; at the total weight one crossing is enough.
        long long lo = *max_element(crates.begin(), crates.end());
        long long hi = accumulate(crates.begin(), crates.end(), 0LL);
        // Invariant: hi always works, and every capacity below lo fails.
        while (lo < hi) {
            const long long mid = lo + (hi - lo) / 2;
            if (crossingsNeeded(crates, mid) <= days) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

private:
    // Greedy check: fill each crossing as far as the capacity allows. Needs capacity >= max crate.
    static int crossingsNeeded(const vector<int>& crates, long long capacity) {
        int crossings = 1;
        long long load = 0;
        for (const int w : crates) {
            if (load + w > capacity) {
                ++crossings;
                load = 0;
            }
            load += w;
        }
        return crossings;
    }
};
