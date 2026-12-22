// Advances mid after swapping with the back, so the animal that arrives from the back is never checked.
class Solution {
public:
    void threeHerds(vector<int>& line) {
        int low = 0, mid = 0, high = static_cast<int>(line.size()) - 1;
        while (mid <= high) {
            if (line[mid] == 0) swap(line[low++], line[mid++]);
            else if (line[mid] == 1) ++mid;
            else swap(line[mid++], line[high--]);
        }
    }
};
