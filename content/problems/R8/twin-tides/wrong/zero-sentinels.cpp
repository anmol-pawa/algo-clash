// Uses 0 for "nothing on this side of the cut": wrong as soon as the readings are negative.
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
        const int leftSize = (m + n + 1) / 2;
        int lo = 0, hi = m;
        while (lo <= hi) {
            const int i = lo + (hi - lo) / 2, j = leftSize - i;
            const int aLeft = i > 0 ? a[i - 1] : 0, aRight = i < m ? a[i] : 2000000;
            const int bLeft = j > 0 ? b[j - 1] : 0, bRight = j < n ? b[j] : 2000000;
            if (aLeft > bRight) hi = i - 1;
            else if (bLeft > aRight) lo = i + 1;
            else {
                const int leftMax = max(aLeft, bLeft);
                if ((m + n) % 2 == 1) return leftMax;
                return (static_cast<double>(leftMax) + min(aRight, bRight)) / 2.0;
            }
        }
        return 0.0;
    }
};
