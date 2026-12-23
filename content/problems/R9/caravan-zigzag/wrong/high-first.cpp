// Wrong: starts with a high load, so every step goes the opposite way.
class Solution {
public:
    void caravanZigzag(vector<int>& loads) {
        vector<int> sorted(loads);
        sort(sorted.begin(), sorted.end());
        const int n = static_cast<int>(loads.size());
        int low = n / 2 - 1;
        int high = n - 1;
        for (int i = 0; i < n; ++i) loads[i] = (i % 2 == 0) ? sorted[high--] : sorted[low--];
    }
};
