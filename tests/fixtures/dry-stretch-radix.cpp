class Solution {
public:
    int dryStretch(const vector<int>& wells) {
        constexpr int kBits = 10;
        constexpr int kKeys = 1 << kBits;
        vector<int> road(wells);
        vector<int> next(road.size());
        // Three stable counting passes of 10 bits cover every value up to 2^30 - 1.
        for (int shift = 0; shift < 30; shift += kBits) {
            vector<int> start(kKeys + 1, 0);
            for (const int w : road) ++start[((w >> shift) & (kKeys - 1)) + 1];
            for (int k = 0; k < kKeys; ++k) start[k + 1] += start[k];
            for (const int w : road) next[start[(w >> shift) & (kKeys - 1)]++] = w;
            swap(road, next);
        }
        int longest = 0;
        for (size_t i = 1; i < road.size(); ++i) longest = max(longest, road[i] - road[i - 1]);
        return longest;
    }
};
