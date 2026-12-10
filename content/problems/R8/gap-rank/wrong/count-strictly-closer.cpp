// Counts pairs with distance < d instead of <= d, so the search lands one past the answer.
class Solution {
public:
    int gapRank(const vector<int>& marks, long long k) {
        vector<int> sorted(marks);
        sort(sorted.begin(), sorted.end());
        int lo = 0, hi = sorted.back() - sorted.front() + 1;
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            long long pairs = 0;
            int left = 0;
            for (int right = 0; right < static_cast<int>(sorted.size()); ++right) {
                while (sorted[right] - sorted[left] >= mid && left < right) ++left;
                pairs += right - left;
            }
            if (pairs >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
};
