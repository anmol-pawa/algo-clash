// Searches for the first gap that does NOT fit and returns it, forgetting the
// final -1, so the answer is one too large.
class Solution {
public:
    int buoySpacing(vector<int> moorings, int buoys) {
        sort(moorings.begin(), moorings.end());
        int lo = 1;
        int hi = moorings.back() - moorings.front() + 1;
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            int placed = 1;
            int last = moorings.front();
            for (const int pos : moorings) {
                if (pos - last >= mid) { ++placed; last = pos; }
            }
            if (placed >= buoys) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
};
