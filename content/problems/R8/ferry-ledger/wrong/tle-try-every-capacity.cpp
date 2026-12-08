// Tries capacities one at a time from the heaviest crate upwards: correct, but the gap
// between the heaviest crate and the answer can be around 10^13.
class Solution {
public:
    long long ferryLedger(const vector<int>& crates, int days) {
        long long capacity = *max_element(crates.begin(), crates.end());
        while (true) {
            int crossings = 1;
            long long load = 0;
            for (const int w : crates) {
                if (load + w > capacity) { ++crossings; load = 0; }
                load += w;
            }
            if (crossings <= days) return capacity;
            ++capacity;
        }
    }
};
