// Tries every rate from 1 upwards: correct, but the answer can be about 10^9,
// so this is O(n * answer) and never finishes on large lanterns.
class Solution {
public:
    int lanternOil(const vector<int>& lanterns, int hours) {
        for (int rate = 1;; ++rate) {
            long long total = 0;
            for (const int oil : lanterns) total += (oil + static_cast<long long>(rate) - 1) / rate;
            if (total <= hours) return rate;
        }
    }
};
