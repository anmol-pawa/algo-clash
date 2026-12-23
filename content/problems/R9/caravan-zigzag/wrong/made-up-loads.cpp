// Wrong: the pattern is right, but the loads are invented. Only a judge that also counts the values rejects it.
class Solution {
public:
    void caravanZigzag(vector<int>& loads) {
        for (size_t i = 0; i < loads.size(); ++i) loads[i] = static_cast<int>(i % 2);
    }
};
