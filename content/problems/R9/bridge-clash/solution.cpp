class Solution {
public:
    int bridgeClash(const vector<vector<int>>& crossings) {
        vector<pair<int, int>> byStart;
        byStart.reserve(crossings.size());
        for (const auto& c : crossings) byStart.push_back({c[0], c[1]});
        sort(byStart.begin(), byStart.end());

        // Until the first clash every earlier caravan has left, so the previous one is the last to leave.
        for (size_t i = 1; i < byStart.size(); ++i) {
            if (byStart[i].first < byStart[i - 1].second) return byStart[i].first;
        }
        return -1;
    }
};
