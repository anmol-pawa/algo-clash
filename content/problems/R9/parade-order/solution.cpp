class Solution {
public:
    string paradeOrder(const string& order, const string& parade) {
        array<int, 26> marchers{};
        for (const char clan : parade) ++marchers[clan - 'a'];

        string result;
        result.reserve(parade.size());
        array<bool, 26> listed{};
        for (const char clan : order) {
            listed[clan - 'a'] = true;
            result.append(marchers[clan - 'a'], clan);
        }
        // One left-to-right pass keeps the unlisted marchers in arrival order.
        for (const char clan : parade) {
            if (!listed[clan - 'a']) result.push_back(clan);
        }
        return result;
    }
};
