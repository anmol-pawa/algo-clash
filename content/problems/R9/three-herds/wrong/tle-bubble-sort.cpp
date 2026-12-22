// Adjacent swaps only: correct, but O(n^2) on a long line.
class Solution {
public:
    void threeHerds(vector<int>& line) {
        for (size_t end = line.size(); end > 1; --end) {
            for (size_t i = 1; i < end; ++i) {
                if (line[i - 1] > line[i]) swap(line[i - 1], line[i]);
            }
        }
    }
};
