// Scans the readings for every query: correct, but O(n * q).
class Solution {
public:
    vector<int> crestFinder(const vector<int>& wave, const vector<int>& queries) {
        vector<int> answers;
        for (const int h : queries) {
            const auto it = find(wave.begin(), wave.end(), h);
            answers.push_back(it == wave.end() ? -1 : static_cast<int>(it - wave.begin()));
        }
        return answers;
    }
};
