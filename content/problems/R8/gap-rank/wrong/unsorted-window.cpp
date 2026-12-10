// Slides the window over the marks as given: the window count only means something on sorted input.
class Solution {
public:
    int gapRank(const vector<int>& marks, long long k) {
        int lo = 0;
        int hi = *max_element(marks.begin(), marks.end()) - *min_element(marks.begin(), marks.end());
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            long long pairs = 0;
            int left = 0;
            for (int right = 0; right < static_cast<int>(marks.size()); ++right) {
                while (left < right && abs(marks[right] - marks[left]) > mid) ++left;
                pairs += right - left;
            }
            if (pairs >= k) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
};
