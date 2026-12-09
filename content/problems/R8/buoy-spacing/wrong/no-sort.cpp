// Runs the right search on the moorings in the order given, without sorting,
// so the greedy check walks back and forth along the channel.
class Solution {
public:
    int buoySpacing(vector<int> moorings, int buoys) {
        int lo = 1;
        int hi = *max_element(moorings.begin(), moorings.end()) - *min_element(moorings.begin(), moorings.end());
        while (lo < hi) {
            const int mid = lo + (hi - lo + 1) / 2;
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
