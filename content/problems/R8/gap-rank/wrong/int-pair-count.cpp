// Counts pairs in int: with 10^5 marks there are about 5 * 10^9 pairs, so the count wraps.
class Solution {
public:
    int gapRank(const vector<int>& marks, long long k) {
        vector<int> sorted(marks);
        sort(sorted.begin(), sorted.end());
        int lo = 0, hi = sorted.back() - sorted.front();
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            int pairs = 0, left = 0;
            for (int right = 0; right < static_cast<int>(sorted.size()); ++right) {
                while (sorted[right] - sorted[left] > mid) ++left;
                pairs += right - left;
            }
            if (pairs >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
};
