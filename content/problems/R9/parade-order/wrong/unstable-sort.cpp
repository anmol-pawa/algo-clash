// Wrong: the comparator is right, but std::sort may reorder unlisted marchers, which all compare as equal.
class Solution {
public:
    string paradeOrder(const string& order, const string& parade) {
        array<int, 26> place;
        place.fill(26);
        for (size_t i = 0; i < order.size(); ++i) place[order[i] - 'a'] = static_cast<int>(i);
        string result = parade;
        sort(result.begin(), result.end(), [&](char a, char b) { return place[a - 'a'] < place[b - 'a']; });
        return result;
    }
};
