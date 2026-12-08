class Solution {
public:
    vector<vector<int>> tideSpan(const vector<int>& readings, const vector<int>& queries) {
        vector<vector<int>> spans;
        spans.reserve(queries.size());
        const int n = static_cast<int>(readings.size());
        for (const int h : queries) {
            const int first = firstAtLeast(readings, h);
            if (first == n || readings[first] != h) {
                spans.push_back({-1, -1});
                continue;
            }
            // The run of h ends just before the first reading that is strictly greater.
            spans.push_back({first, firstGreater(readings, h) - 1});
        }
        return spans;
    }

private:
    // Half-open search over [lo, hi): everything left of lo is < h, everything from hi on is >= h.
    static int firstAtLeast(const vector<int>& a, int h) {
        int lo = 0;
        int hi = static_cast<int>(a.size());
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            if (a[mid] < h) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    // Same template, but equal readings now belong to the left side.
    static int firstGreater(const vector<int>& a, int h) {
        int lo = 0;
        int hi = static_cast<int>(a.size());
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            if (a[mid] <= h) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
};
