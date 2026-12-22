// Stops when mid == high, leaving the last unknown animal unchecked (fails on [1,0]).
class Solution {
public:
    void threeHerds(vector<int>& line) {
        int low = 0, mid = 0, high = static_cast<int>(line.size()) - 1;
        while (mid < high) {
            if (line[mid] == 0) swap(line[low++], line[mid++]);
            else if (line[mid] == 1) ++mid;
            else swap(line[mid], line[high--]);
        }
    }
};
