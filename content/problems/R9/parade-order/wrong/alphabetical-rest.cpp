// Wrong: appends the unlisted clans from a tally, which puts them in alphabetical order.
class Solution {
public:
    string paradeOrder(const string& order, const string& parade) {
        array<int, 26> marchers{};
        for (const char clan : parade) ++marchers[clan - 'a'];
        string result;
        for (const char clan : order) {
            result.append(marchers[clan - 'a'], clan);
            marchers[clan - 'a'] = 0;
        }
        for (int i = 0; i < 26; ++i) result.append(marchers[i], static_cast<char>('a' + i));
        return result;
    }
};
