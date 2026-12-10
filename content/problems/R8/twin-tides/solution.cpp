class Solution {
public:
    vector<double> twinTides(const vector<int>& east, const vector<int>& west, const vector<vector<int>>& queries) {
        vector<double> medians;
        medians.reserve(queries.size());
        for (const auto& q : queries) medians.push_back(prefixMedian(east, q[0], west, q[1]));
        return medians;
    }

private:
    // Median of a[0..m) and b[0..n) taken together (m + n >= 1), in O(log min(m, n)).
    static double prefixMedian(const vector<int>& a, int m, const vector<int>& b, int n) {
        if (m > n) return prefixMedian(b, n, a, m);  // cut the shorter prefix so j stays in [0, n]
        const int NEG = numeric_limits<int>::min();
        const int POS = numeric_limits<int>::max();
        const int leftSize = (m + n + 1) / 2;  // the left half keeps the extra value when the total is odd
        int lo = 0, hi = m;
        // i values from a and j = leftSize - i values from b form the left half.
        // The cut is right when every left value <= every right value.
        while (lo <= hi) {
            const int i = lo + (hi - lo) / 2;
            const int j = leftSize - i;
            const int aLeft = i > 0 ? a[i - 1] : NEG;
            const int aRight = i < m ? a[i] : POS;
            const int bLeft = j > 0 ? b[j - 1] : NEG;
            const int bRight = j < n ? b[j] : POS;
            if (aLeft > bRight) {
                hi = i - 1;  // took too many from a
            } else if (bLeft > aRight) {
                lo = i + 1;  // took too few from a
            } else {
                const int leftMax = max(aLeft, bLeft);
                if ((m + n) % 2 == 1) return leftMax;
                const int rightMin = min(aRight, bRight);
                return (static_cast<double>(leftMax) + rightMin) / 2.0;
            }
        }
        return 0.0;  // unreachable: some cut always satisfies both checks
    }
};
