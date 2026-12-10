class Solution {
public:
    vector<int> convoySplit(const vector<int>& loads, int k) {
        const long long best = smallestHeaviest(loads, k);
        // Rebuild: make each group as long as the limit allows, but leave at least one
        // wagon for every group still to come.
        const int n = static_cast<int>(loads.size());
        vector<int> sizes;
        sizes.reserve(k);
        int start = 0;
        for (int g = 0; g < k; ++g) {
            const int groupsAfter = k - g - 1;
            long long load = 0;
            int end = start;
            while (end < n - groupsAfter && load + loads[end] <= best) load += loads[end++];
            sizes.push_back(end - start);
            start = end;
        }
        return sizes;
    }

private:
    // Binary search on the answer: the smallest limit that needs at most k groups.
    static long long smallestHeaviest(const vector<int>& loads, int k) {
        long long lo = *max_element(loads.begin(), loads.end());
        long long hi = accumulate(loads.begin(), loads.end(), 0LL);
        // Invariant: hi is feasible, and every limit below lo is not.
        while (lo < hi) {
            const long long mid = lo + (hi - lo) / 2;
            if (groupsNeeded(loads, mid) <= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

    // Fewest groups with every group's load <= limit (limit >= the heaviest wagon).
    static int groupsNeeded(const vector<int>& loads, long long limit) {
        int groups = 1;
        long long load = 0;
        for (const int w : loads) {
            if (load + w > limit) {
                ++groups;
                load = 0;
            }
            load += w;
        }
        return groups;
    }
};
