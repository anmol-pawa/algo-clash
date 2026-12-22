class Solution {
public:
    vector<int> corralCall(const vector<int>& brands, const vector<int>& called) {
        unordered_map<int, int> herdSize;
        for (const int brand : brands) ++herdSize[brand];

        vector<int> entry;
        entry.reserve(brands.size());
        for (const int brand : called) {
            const auto it = herdSize.find(brand);
            if (it == herdSize.end()) continue;
            entry.insert(entry.end(), it->second, brand);
            herdSize.erase(it);  // Only uncalled herds stay in the map.
        }

        vector<pair<int, int>> rest(herdSize.begin(), herdSize.end());  // (brand, size)
        sort(rest.begin(), rest.end(), [](const auto& a, const auto& b) {
            if (a.second != b.second) return a.second > b.second;
            return a.first < b.first;
        });
        for (const auto& [brand, size] : rest) entry.insert(entry.end(), size, brand);
        return entry;
    }
};
