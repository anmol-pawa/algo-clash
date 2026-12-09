// Counts oil / rate hours per lantern instead of rounding up, so a partly
// filled last hour is free and the rate comes out too small.
class Solution {
public:
    int lanternOil(const vector<int>& lanterns, int hours) {
        int lo = 1;
        int hi = *max_element(lanterns.begin(), lanterns.end());
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            long long total = 0;
            for (const int oil : lanterns) total += oil / mid;
            if (total <= hours) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
};
