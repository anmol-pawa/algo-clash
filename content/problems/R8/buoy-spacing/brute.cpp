class Solution {
public:
    int buoySpacing(vector<int> moorings, int buoys) {
        // Try every subset of exactly `buoys` moorings (small inputs only).
        sort(moorings.begin(), moorings.end());
        const int n = static_cast<int>(moorings.size());
        int best = 0;
        for (int mask = 0; mask < (1 << n); ++mask) {
            if (__builtin_popcount(mask) != buoys) continue;
            int prev = -1;
            int closest = INT_MAX;
            for (int i = 0; i < n; ++i) {
                if (!(mask >> i & 1)) continue;
                if (prev >= 0) closest = min(closest, moorings[i] - moorings[prev]);
                prev = i;
            }
            best = max(best, closest);
        }
        return best;
    }
};
