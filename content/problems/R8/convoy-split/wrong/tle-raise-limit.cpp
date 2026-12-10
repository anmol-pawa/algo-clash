// Tries limits one at a time from the heaviest wagon upwards: up to about 10^14 checks.
class Solution {
public:
    vector<int> convoySplit(const vector<int>& loads, int k) {
        long long best = *max_element(loads.begin(), loads.end());
        while (groupsNeeded(loads, best) > k) ++best;
        const int n = static_cast<int>(loads.size());
        vector<int> sizes;
        int start = 0;
        for (int g = 0; g < k; ++g) {
            long long load = 0;
            int end = start;
            while (end < n - (k - g - 1) && load + loads[end] <= best) load += loads[end++];
            sizes.push_back(end - start);
            start = end;
        }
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
