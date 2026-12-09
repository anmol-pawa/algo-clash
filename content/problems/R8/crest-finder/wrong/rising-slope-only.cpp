// Finds the crest correctly but only searches the rising slope, so heights
// that appear only after the crest are reported missing.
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
        vector<int> answers;
        for (const int h : queries) {
            const auto it = lower_bound(wave.begin(), wave.begin() + lo + 1, h);
            answers.push_back(it != wave.begin() + lo + 1 && *it == h ? static_cast<int>(it - wave.begin()) : -1);
        }
        return answers;
    }
};
