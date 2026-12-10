// Right search, but counts pairs by checking every pair: O(n^2) per step, about 10^11 steps on the perf tests.
class Solution {
public:
    int gapRank(const vector<int>& marks, long long k) {
        int lo = 0;
        int hi = *max_element(marks.begin(), marks.end()) - *min_element(marks.begin(), marks.end());
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            long long pairs = 0;
            for (size_t i = 0; i < marks.size(); ++i)
                for (size_t j = i + 1; j < marks.size(); ++j)
                    if (abs(marks[i] - marks[j]) <= mid) ++pairs;
            if (pairs >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
};
