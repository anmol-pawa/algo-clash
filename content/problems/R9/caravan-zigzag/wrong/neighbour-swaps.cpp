// Wrong: the one-pass swap for the version that allows equal neighbours; it cannot separate equal loads.
class Solution {
public:
    void caravanZigzag(vector<int>& loads) {
        for (size_t i = 1; i < loads.size(); ++i) {
            const bool shouldRise = i % 2 == 1;
            if (shouldRise ? loads[i - 1] > loads[i] : loads[i - 1] < loads[i]) swap(loads[i - 1], loads[i]);
        }
    }
};
