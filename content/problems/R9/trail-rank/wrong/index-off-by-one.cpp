// Wrong: compares with the 0-based position, so the caravan at position r+1 only needs r wagons.
class Solution {
public:
    int trailRank(const vector<int>& wagons) {
        vector<int> sorted(wagons);
        sort(sorted.rbegin(), sorted.rend());
        int rank = 0;
        while (rank < static_cast<int>(sorted.size()) && sorted[rank] >= rank) ++rank;
        return rank;
    }
};
