class Solution {
public:
    void caravanZigzag(vector<int>& loads) {
        vector<int> sorted(loads);
        sort(sorted.begin(), sorted.end());

        const int n = static_cast<int>(loads.size());
        int low = (n - 1) / 2;  // Last of the smaller half, which gets the extra camel when n is odd.
        int high = n - 1;       // Last of the larger half.
        // Deal both halves from the top down, so equal middle values end up far apart.
        for (int i = 0; i < n; ++i) {
            loads[i] = (i % 2 == 0) ? sorted[low--] : sorted[high--];
        }
    }
};
