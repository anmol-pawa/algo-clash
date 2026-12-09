class Solution {
public:
    int lanternOil(const vector<int>& lanterns, int hours) {
        // Rate 1 is the slowest possible; at the largest lantern every lantern takes one hour,
        // which fits because hours >= lanterns.size().
        int lo = 1;
        int hi = *max_element(lanterns.begin(), lanterns.end());
        // Invariant: hi always finishes in time, and every rate below lo is too slow.
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            if (hoursNeeded(lanterns, mid) <= hours) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

private:
    // Each lantern takes ceil(oil / rate) hours. The total can reach 10^14, so it is a long long.
    static long long hoursNeeded(const vector<int>& lanterns, int rate) {
        long long total = 0;
        for (const int oil : lanterns) total += (oil + static_cast<long long>(rate) - 1) / rate;
        return total;
    }
};
