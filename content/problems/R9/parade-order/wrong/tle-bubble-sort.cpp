// Right order and stable, but swaps neighbours one step at a time: O(n^2).
class Solution {
public:
    string paradeOrder(const string& order, const string& parade) {
        array<int, 26> place;
        place.fill(26);
        for (size_t i = 0; i < order.size(); ++i) place[order[i] - 'a'] = static_cast<int>(i);
        string result = parade;
        for (size_t end = result.size(); end > 1; --end) {
            for (size_t i = 1; i < end; ++i) {
                if (place[result[i - 1] - 'a'] > place[result[i] - 'a']) swap(result[i - 1], result[i]);
            }
        }
        return result;
    }
};
