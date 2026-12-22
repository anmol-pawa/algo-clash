class Solution {
public:
    int trailRank(const vector<int>& wagons) {
        const int n = static_cast<int>(wagons.size());
        // The rank never exceeds n, so sizes above n are all equivalent to n.
        vector<int> countOfSize(n + 1, 0);
        for (const int w : wagons) ++countOfSize[min(w, n)];

        int atLeast = 0;  // Caravans with at least `rank` wagons.
        for (int rank = n; rank > 0; --rank) {
            atLeast += countOfSize[rank];
            if (atLeast >= rank) return rank;
        }
        return 0;
    }
};
