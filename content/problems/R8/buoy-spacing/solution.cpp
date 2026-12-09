class Solution {
public:
    int buoySpacing(vector<int> moorings, int buoys) {
        sort(moorings.begin(), moorings.end());
        // Gap 1 always works (positions are distinct); no gap can exceed the full span.
        int lo = 1;
        int hi = moorings.back() - moorings.front();
        // Invariant: gap lo always fits, and every gap above hi does not.
        while (lo < hi) {
            const int mid = lo + (hi - lo + 1) / 2;  // round up so lo = mid always moves
            if (canPlace(moorings, buoys, mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }

private:
    // Greedy: tie the first buoy at the leftmost mooring, then each next one at the first
    // mooring at least `gap` past the previous buoy. Taking the earliest spot is never worse.
    static bool canPlace(const vector<int>& sorted, int buoys, int gap) {
        int placed = 1;
        int last = sorted.front();
        for (const int pos : sorted) {
            if (pos - last >= gap) {
                ++placed;
                last = pos;
                if (placed == buoys) return true;
            }
        }
        return false;
    }
};
