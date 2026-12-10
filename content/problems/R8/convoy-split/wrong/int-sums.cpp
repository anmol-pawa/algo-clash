// Keeps the limit and the running loads in int: totals past about 2.1 * 10^9 overflow.
class Solution {
public:
    vector<int> convoySplit(const vector<int>& loads, int k) {
        int lo = *max_element(loads.begin(), loads.end());
        int hi = 0;
        for (const int w : loads) hi += w;
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            if (groupsNeeded(loads, mid) <= k) hi = mid;
            else lo = mid + 1;
        }
        const int n = static_cast<int>(loads.size());
        vector<int> sizes;
        int start = 0;
        for (int g = 0; g < k; ++g) {
            int load = 0, end = start;
            while (end < n - (k - g - 1) && load + loads[end] <= lo) load += loads[end++];
            sizes.push_back(end - start);
            start = end;
        }
        return sizes;
    }

private:
    static int groupsNeeded(const vector<int>& loads, int limit) {
        int groups = 1, load = 0;
        for (const int w : loads) {
            if (load + w > limit) { ++groups; load = 0; }
            load += w;
        }
        return groups;
    }
};
