class Solution {
public:
    vector<int> crestFinder(const vector<int>& wave, const vector<int>& queries) {
        vector<int> answers;
        for (const int h : queries) {
            int found = -1;
            for (int i = 0; i < static_cast<int>(wave.size()); ++i) {
                if (wave[i] == h) { found = i; break; }
            }
            answers.push_back(found);
        }
        return answers;
    }
};
