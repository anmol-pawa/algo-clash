// Tries every gap from the full span downwards and returns the first that fits:
// correct, but O(n * D) when the answer is small and the span is about 10^9.
class Solution {
public:
    int buoySpacing(vector<int> moorings, int buoys) {
        sort(moorings.begin(), moorings.end());
        for (int gap = moorings.back() - moorings.front(); gap > 1; --gap) {
            int placed = 1;
            int last = moorings.front();
            for (const int pos : moorings) {
                if (pos - last >= gap) { ++placed; last = pos; }
            }
            if (placed >= buoys) return gap;
        }
        return 1;
    }
};
