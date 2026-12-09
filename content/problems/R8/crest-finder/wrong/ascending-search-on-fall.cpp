// Searches the falling slope with a plain ascending lower_bound, which is
// meaningless on decreasing data and misses most heights after the crest.
class Solution {
public:
    vector<int> crestFinder(const vector<int>& wave, const vector<int>& queries) {
        int lo = 0;
        int hi = static_cast<int>(wave.size()) - 1;
        while (lo < hi) {
            const int mid = lo + (hi - lo) / 2;
            if (wave[mid] < wave[mid + 1]) lo = mid + 1;
            else hi = mid;
        }
        const int crest = lo;
        vector<int> answers;
        for (const int h : queries) {
            const auto rise = lower_bound(wave.begin(), wave.begin() + crest + 1, h);
            if (rise != wave.begin() + crest + 1 && *rise == h) {
                answers.push_back(static_cast<int>(rise - wave.begin()));
                continue;
            }
            const auto fall = lower_bound(wave.begin() + crest + 1, wave.end(), h);
            answers.push_back(fall != wave.end() && *fall == h ? static_cast<int>(fall - wave.begin()) : -1);
        }
        return answers;
    }
};
