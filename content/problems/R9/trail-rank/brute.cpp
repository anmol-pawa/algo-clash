class Solution {
public:
    int trailRank(const vector<int>& wagons) {
        int best = 0;
        for (int rank = 1; rank <= static_cast<int>(wagons.size()); ++rank) {
            int atLeast = 0;
            for (const int w : wagons) {
                if (w >= rank) ++atLeast;
            }
            if (atLeast >= rank) best = rank;
        }
        return best;
    }
};
