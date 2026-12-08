// The one-pass search, but it tests "left half sorted" with < instead of <=.
// When lo == mid the left half is a single, sorted element, and this misjudges it.
class Solution {
public:
    vector<int> turnedCharts(const vector<int>& marks, const vector<int>& queries) {
        vector<int> found;
        for (const int h : queries) {
            int lo = 0, hi = static_cast<int>(marks.size()) - 1, at = -1;
            while (lo <= hi) {
                const int mid = lo + (hi - lo) / 2;
                if (marks[mid] == h) { at = mid; break; }
                if (marks[lo] < marks[mid]) {
                    if (marks[lo] <= h && h < marks[mid]) hi = mid - 1;
                    else lo = mid + 1;
                } else {
                    if (marks[mid] < h && h <= marks[hi]) lo = mid + 1;
                    else hi = mid - 1;
                }
            }
            found.push_back(at);
        }
        return found;
    }
};
