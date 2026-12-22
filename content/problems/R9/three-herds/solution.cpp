class Solution {
public:
    void threeHerds(vector<int>& line) {
        // Invariant: [0, low) holds goats (0), [low, mid) sheep (1), (high, end] yaks (2).
        // Everything in [mid, high] has not been looked at yet.
        int low = 0;
        int mid = 0;
        int high = static_cast<int>(line.size()) - 1;
        while (mid <= high) {
            if (line[mid] == 0) {
                swap(line[low++], line[mid++]);
            } else if (line[mid] == 1) {
                ++mid;
            } else {
                // The animal swapped in from the back is unknown, so mid stays put.
                swap(line[mid], line[high--]);
            }
        }
    }
};
