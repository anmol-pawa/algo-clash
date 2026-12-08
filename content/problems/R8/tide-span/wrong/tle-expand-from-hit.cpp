// Finds any index holding h with a classic binary search, then walks outwards.
// Correct, but a run of equal readings makes every query O(n).
class Solution {
public:
    vector<vector<int>> tideSpan(const vector<int>& readings, const vector<int>& queries) {
        vector<vector<int>> spans;
        for (const int h : queries) {
            int lo = 0, hi = static_cast<int>(readings.size()) - 1, hit = -1;
            while (lo <= hi) {
                const int mid = lo + (hi - lo) / 2;
                if (readings[mid] == h) { hit = mid; break; }
                if (readings[mid] < h) lo = mid + 1;
                else hi = mid - 1;
            }
            if (hit == -1) { spans.push_back({-1, -1}); continue; }
            int first = hit, last = hit;
            while (first > 0 && readings[first - 1] == h) --first;
            while (last + 1 < static_cast<int>(readings.size()) && readings[last + 1] == h) ++last;
            spans.push_back({first, last});
        }
        return spans;
    }
};
