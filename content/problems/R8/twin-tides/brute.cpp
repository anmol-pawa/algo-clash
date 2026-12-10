class Solution {
public:
    vector<double> twinTides(const vector<int>& east, const vector<int>& west, const vector<vector<int>>& queries) {
        vector<double> medians;
        for (const auto& q : queries) {
            vector<int> all(east.begin(), east.begin() + q[0]);
            all.insert(all.end(), west.begin(), west.begin() + q[1]);
            sort(all.begin(), all.end());
            const size_t s = all.size();
            if (s % 2 == 1) medians.push_back(all[s / 2]);
            else medians.push_back((static_cast<double>(all[s / 2 - 1]) + all[s / 2]) / 2.0);
        }
        return medians;
    }
};
