// Wrong: clans missing from the list keep place 0, so they tie with the first listed clan.
class Solution {
public:
    string paradeOrder(const string& order, const string& parade) {
        array<int, 26> place{};
        for (size_t i = 0; i < order.size(); ++i) place[order[i] - 'a'] = static_cast<int>(i);
        string result = parade;
        stable_sort(result.begin(), result.end(), [&](char a, char b) { return place[a - 'a'] < place[b - 'a']; });
        return result;
    }
};
