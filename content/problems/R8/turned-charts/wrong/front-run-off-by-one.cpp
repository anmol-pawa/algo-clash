// Finds the rotation point correctly but sends values equal to marks[0] to the back run.
class Solution {
public:
    vector<int> turnedCharts(const vector<int>& marks, const vector<int>& queries) {
        const int n = static_cast<int>(marks.size());
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            if (marks[mid] > marks[hi]) lo = mid + 1;
            else hi = mid;
        }
        const int pivot = lo;
        vector<int> found;
        for (const int h : queries) {
            const bool inFrontRun = pivot > 0 && h > marks[0];
            const auto first = marks.begin() + (inFrontRun ? 0 : pivot);
            const auto last = inFrontRun ? marks.begin() + pivot : marks.end();
            const auto it = lower_bound(first, last, h);
            found.push_back(it != last && *it == h ? static_cast<int>(it - marks.begin()) : -1);
        }
        return found;
    }
};
