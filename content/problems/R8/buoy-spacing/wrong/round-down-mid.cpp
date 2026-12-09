// Keeps lo = mid on success but rounds mid down, so with hi = lo + 1 and a
// fitting lo the loop never moves and runs until the time limit.
class Solution {
public:
    int buoySpacing(vector<int> moorings, int buoys) {
        sort(moorings.begin(), moorings.end());
        int lo = 1;
        int hi = moorings.back() - moorings.front();
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            int placed = 1;
            int last = moorings.front();
            for (const int pos : moorings) {
                if (pos - last >= mid) { ++placed; last = pos; }
            }
            if (placed >= buoys) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }
};
