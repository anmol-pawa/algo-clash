class Solution {
public:
    int lanternOil(const vector<int>& lanterns, int hours) {
        for (int rate = 1;; ++rate) {
            long long total = 0;
            for (const int oil : lanterns) total += (oil + rate - 1) / rate;
            if (total <= hours) return rate;
        }
    }
};
