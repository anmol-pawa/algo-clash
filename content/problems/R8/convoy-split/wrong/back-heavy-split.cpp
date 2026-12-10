// Finds the right limit but fills groups from the back, so later groups are long: a valid split, not the one asked for.
class Solution {
public:
    vector<int> convoySplit(const vector<int>& loads, int k) {
        long long lo = *max_element(loads.begin(), loads.end());
        long long hi = accumulate(loads.begin(), loads.end(), 0LL);
        while (lo < hi) {
            const long long mid = lo + (hi - lo) / 2;
            if (groupsNeeded(loads, mid) <= k) hi = mid;
            else lo = mid + 1;
        }
        vector<int> sizes;
        int end = static_cast<int>(loads.size());
        for (int g = 0; g < k; ++g) {
            const int groupsBefore = k - g - 1;
            long long load = 0;
            int start = end;
            while (start > groupsBefore && load + loads[start - 1] <= lo) load += loads[--start];
            sizes.push_back(end - start);
            end = start;
        }
        reverse(sizes.begin(), sizes.end());
        return sizes;
    }

private:
    static int groupsNeeded(const vector<int>& loads, long long limit) {
        int groups = 1;
        long long load = 0;
        for (const int w : loads) {
            if (load + w > limit) { ++groups; load = 0; }
            load += w;
        }
        return groups;
    }
};
