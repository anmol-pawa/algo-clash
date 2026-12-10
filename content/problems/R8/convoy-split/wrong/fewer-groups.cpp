// Right limit, but rebuilds with the plain greedy: when fewer than k groups suffice it returns fewer than k.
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
        int count = 0;
        long long load = 0;
        for (const int w : loads) {
            if (load + w > lo) { sizes.push_back(count); count = 0; load = 0; }
            load += w;
            ++count;
        }
        sizes.push_back(count);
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
