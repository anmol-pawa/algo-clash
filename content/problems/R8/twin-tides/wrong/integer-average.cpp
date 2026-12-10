// Right cut, but averages the two middle values in int: (3 + 4) / 2 gives 3, not 3.5.
class Solution {
public:
    vector<double> twinTides(const vector<int>& east, const vector<int>& west, const vector<vector<int>>& queries) {
        vector<double> medians;
        for (const auto& q : queries) medians.push_back(prefixMedian(east, q[0], west, q[1]));
        return medians;
    }

private:
    static double prefixMedian(const vector<int>& a, int m, const vector<int>& b, int n) {
        if (m > n) return prefixMedian(b, n, a, m);
        const int NEG = numeric_limits<int>::min(), POS = numeric_limits<int>::max();
        const int leftSize = (m + n + 1) / 2;
        int lo = 0, hi = m;
        while (lo <= hi) {
            const int i = lo + (hi - lo) / 2, j = leftSize - i;
            const int aLeft = i > 0 ? a[i - 1] : NEG, aRight = i < m ? a[i] : POS;
            const int bLeft = j > 0 ? b[j - 1] : NEG, bRight = j < n ? b[j] : POS;
            if (aLeft > bRight) hi = i - 1;
            else if (bLeft > aRight) lo = i + 1;
            else {
                const int leftMax = max(aLeft, bLeft);
                if ((m + n) % 2 == 1) return leftMax;
                return (leftMax + min(aRight, bRight)) / 2;
            }
        }
        return 0.0;
    }
};
