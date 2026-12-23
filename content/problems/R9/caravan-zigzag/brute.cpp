class Solution {
public:
    void caravanZigzag(vector<int>& loads) {
        // Try every order until one alternates strictly.
        sort(loads.begin(), loads.end());
        do {
            bool ok = true;
            for (size_t i = 1; i < loads.size(); ++i) {
                ok = ok && (i % 2 == 1 ? loads[i - 1] < loads[i] : loads[i - 1] > loads[i]);
            }
            if (ok) return;
        } while (next_permutation(loads.begin(), loads.end()));
    }
};
