// Searches the falling slope before the rising one, so a height that appears
// on both slopes gets the larger index instead of the smallest.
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
            const auto fall = lower_bound(wave.begin() + crest + 1, wave.end(), h, greater<int>());
            if (fall != wave.end() && *fall == h) {
                answers.push_back(static_cast<int>(fall - wave.begin()));
                continue;
            }
            const auto rise = lower_bound(wave.begin(), wave.begin() + crest + 1, h);
            answers.push_back(rise != wave.begin() + crest + 1 && *rise == h ? static_cast<int>(rise - wave.begin()) : -1);
        }
        return answers;
    }
};
