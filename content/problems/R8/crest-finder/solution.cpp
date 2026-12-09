class Solution {
public:
    vector<int> crestFinder(const vector<int>& wave, const vector<int>& queries) {
        const int n = static_cast<int>(wave.size());
        // Find the crest once. Invariant: the crest index is in [lo, hi].
        int lo = 0;
        int hi = n - 1;
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            if (wave[mid] < wave[mid + 1]) lo = mid + 1;  // still climbing: the crest is to the right
            else hi = mid;                                // falling (or at the crest): it is here or left
        }
        const int crest = lo;

        vector<int> answers;
        answers.reserve(queries.size());
        for (const int h : queries) {
            // The rising slope [0, crest] comes first, so a hit there is the smallest index.
            const auto rise = lower_bound(wave.begin(), wave.begin() + crest + 1, h);
            if (rise != wave.begin() + crest + 1 && *rise == h) {
                answers.push_back(static_cast<int>(rise - wave.begin()));
                continue;
            }
            // The falling slope (crest, n) is sorted in decreasing order, so search with greater<>.
            const auto fall = lower_bound(wave.begin() + crest + 1, wave.end(), h, greater<int>());
            answers.push_back(fall != wave.end() && *fall == h ? static_cast<int>(fall - wave.begin()) : -1);
        }
        return answers;
    }
};
