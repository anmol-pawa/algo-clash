// Correct, but picks the next largest load by scanning the whole line each time: 10^10 steps at full size.
class Solution {
public:
    void caravanZigzag(vector<int>& loads) {
        const int n = static_cast<int>(loads.size());
        vector<int> order(n);
        vector<bool> used(n, false);
        for (int i = 0; i < n; ++i) {
            int best = -1;
            for (int j = 0; j < n; ++j) {
                if (!used[j] && (best == -1 || loads[j] > loads[best])) best = j;
            }
            used[best] = true;
            order[i] = loads[best];  // Descending.
        }
        const int half = n / 2;
        for (int i = 0; i < n; ++i) loads[i] = (i % 2 == 0) ? order[half + i / 2] : order[i / 2];
    }
};
