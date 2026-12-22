// Wrong: sorts (size, brand) pairs in descending order, so ties go to the larger brand.
class Solution {
public:
    vector<int> corralCall(const vector<int>& brands, const vector<int>& called) {
        unordered_map<int, int> herdSize;
        for (const int brand : brands) ++herdSize[brand];
        vector<int> entry;
        for (const int brand : called) {
            const auto it = herdSize.find(brand);
            if (it == herdSize.end()) continue;
            entry.insert(entry.end(), it->second, brand);
            herdSize.erase(it);
        }
        vector<pair<int, int>> rest;
        for (const auto& [brand, size] : herdSize) rest.push_back({size, brand});
        sort(rest.rbegin(), rest.rend());
        for (const auto& [size, brand] : rest) entry.insert(entry.end(), size, brand);
        return entry;
    }
};
