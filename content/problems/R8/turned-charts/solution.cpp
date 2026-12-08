class Solution {
public:
    vector<int> turnedCharts(const vector<int>& marks, const vector<int>& queries) {
        const int n = static_cast<int>(marks.size());
        // The smallest marker starts the second sorted run (index 0 when there was no rotation).
        const int pivot = rotationPoint(marks);
        vector<int> found;
        found.reserve(queries.size());
        for (const int h : queries) {
            // [0, pivot) holds the values >= marks[0]; [pivot, n) holds the smaller ones.
            const bool inFrontRun = pivot > 0 && h >= marks[0];
            const int lo = inFrontRun ? 0 : pivot;
            const int hi = inFrontRun ? pivot : n;
            const int i = firstAtLeast(marks, lo, hi, h);
            found.push_back(i < hi && marks[i] == h ? i : -1);
        }
        return found;
    }

private:
    // Index of the minimum. Invariant: the minimum lies in [lo, hi].
    static int rotationPoint(const vector<int>& a) {
        int lo = 0;
        int hi = static_cast<int>(a.size()) - 1;
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            if (a[mid] > a[hi]) lo = mid + 1;  // the drop is to the right of mid
            else hi = mid;                     // [mid, hi] is sorted, so the minimum is at or left of mid
        }
        return lo;
    }

    // First index in the sorted range [lo, hi) whose value is >= h (hi if none).
    static int firstAtLeast(const vector<int>& a, int lo, int hi, int h) {
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            if (a[mid] < h) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
};
