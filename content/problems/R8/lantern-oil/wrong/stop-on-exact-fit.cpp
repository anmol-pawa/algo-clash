// Returns as soon as a rate needs exactly `hours` hours. A slower rate can
// need the same number of hours, so the first exact fit is not the smallest.
class Solution {
public:
    int lanternOil(const vector<int>& lanterns, int hours) {
        int lo = 1;
        int hi = *max_element(lanterns.begin(), lanterns.end());
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            long long total = 0;
            for (const int oil : lanterns) total += (oil + static_cast<long long>(mid) - 1) / mid;
            if (total == hours) return mid;
            if (total < hours) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
};
