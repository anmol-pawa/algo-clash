class Solution {
public:
    int gapRank(const vector<int>& marks, long long k) {
        vector<int> gaps;
        for (size_t i = 0; i < marks.size(); ++i)
            for (size_t j = i + 1; j < marks.size(); ++j) gaps.push_back(abs(marks[i] - marks[j]));
        sort(gaps.begin(), gaps.end());
        return gaps[k - 1];
    }
};
