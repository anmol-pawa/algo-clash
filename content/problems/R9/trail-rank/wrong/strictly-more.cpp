// Wrong: demands more than r wagons, so a caravan of exactly r wagons is not counted towards rank r.
class Solution {
public:
    int trailRank(const vector<int>& wagons) {
        vector<int> sorted(wagons);
        sort(sorted.rbegin(), sorted.rend());
        int rank = 0;
        while (rank < static_cast<int>(sorted.size()) && sorted[rank] > rank + 1) ++rank;
        return rank;
    }
};
