// Correct, but insertion sort moves about n^2 / 4 wells on a shuffled list: 2.5 * 10^9 steps at full size.
class Solution {
public:
    int dryStretch(const vector<int>& wells) {
        list<int> road;
        for (const int well : wells) {
            auto it = road.begin();
            while (it != road.end() && *it < well) ++it;
            road.insert(it, well);
        }
        int longest = 0;
        for (auto it = next(road.begin()); it != road.end(); ++it) longest = max(longest, *it - *prev(it));
        return longest;
    }
};
