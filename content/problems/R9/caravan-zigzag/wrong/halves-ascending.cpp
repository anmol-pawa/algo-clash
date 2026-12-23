// Wrong: deals both halves from the smallest up, so equal middle values can meet.
class Solution {
public:
    void caravanZigzag(vector<int>& loads) {
        vector<int> sorted(loads);
        sort(sorted.begin(), sorted.end());
        const int n = static_cast<int>(loads.size());
        int low = 0;
        int high = (n + 1) / 2;
        for (int i = 0; i < n; ++i) loads[i] = (i % 2 == 0) ? sorted[low++] : sorted[high++];
    }
};
