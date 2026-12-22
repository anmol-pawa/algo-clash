class Solution {
public:
    string paradeOrder(const string& order, const string& parade) {
        // Insert each marcher behind everyone who must march before them or level with them.
        const auto place = [&](char clan) { return min(order.find(clan), order.size()); };
        string result;
        for (const char clan : parade) {
            size_t at = result.size();
            while (at > 0 && place(result[at - 1]) > place(clan)) --at;
            result.insert(result.begin() + static_cast<long>(at), clan);
        }
        return result;
    }
};
