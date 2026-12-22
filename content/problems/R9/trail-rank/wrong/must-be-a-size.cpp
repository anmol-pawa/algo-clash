// Wrong: only tries ranks that appear as a caravan size, but [50] has rank 1.
class Solution {
public:
    int trailRank(const vector<int>& wagons) {
        vector<int> sorted(wagons);
        sort(sorted.begin(), sorted.end());
        const int n = static_cast<int>(sorted.size());
        int best = 0;
        for (int i = 0; i < n; ++i) {
            if (n - i >= sorted[i]) best = max(best, sorted[i]);
        }
        return best;
    }
};
