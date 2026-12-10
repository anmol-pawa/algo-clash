class Solution {
public:
    int gapRank(const vector<int>& marks, long long k) {
        vector<int> sorted(marks);
        sort(sorted.begin(), sorted.end());
        // Binary search on the gap value: the smallest d with at least k pairs at distance <= d.
        int lo = 0;
        int hi = sorted.back() - sorted.front();
        // Invariant: hi is a valid answer bound (pairsWithin(hi) >= k), and every d below lo has too few pairs.
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            if (pairsWithin(sorted, mid) >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }

private:
    // Number of pairs i < j with sorted[j] - sorted[i] <= d, by a sliding window in O(n).
    static long long pairsWithin(const vector<int>& sorted, int d) {
        long long pairs = 0;
        int left = 0;
        for (int right = 0; right < static_cast<int>(sorted.size()); ++right) {
            while (sorted[right] - sorted[left] > d) ++left;
            pairs += right - left;  // every mark in [left, right) pairs with sorted[right]
        }
        return pairs;
    }
};
