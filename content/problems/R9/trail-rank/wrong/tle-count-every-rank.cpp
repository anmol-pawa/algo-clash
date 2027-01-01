// Correct, but recounts all the caravans for every candidate rank: 4 * 10^10 steps for 200000 caravans.
class Solution {
public:
    int trailRank(const vector<int>& wagons) {
        for (int rank = static_cast<int>(wagons.size()); rank > 0; --rank) {
            int atLeast = 0;
            for (const int w : wagons) {
                if (w >= rank) ++atLeast;
            }
            if (atLeast >= rank) return rank;
        }
        return 0;
    }
};
