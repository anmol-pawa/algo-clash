// Keeps the weights in int: the total and the running load overflow past about 2.1 * 10^9.
class Solution {
public:
    long long ferryLedger(const vector<int>& crates, int days) {
        int lo = *max_element(crates.begin(), crates.end());
        int hi = 0;
        for (const int w : crates) hi += w;
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            int crossings = 1, load = 0;
            for (const int w : crates) {
                if (load + w > mid) { ++crossings; load = 0; }
                load += w;
            }
            if (crossings <= days) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
};
