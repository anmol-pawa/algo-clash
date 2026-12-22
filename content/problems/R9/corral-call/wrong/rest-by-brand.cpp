// Wrong: sorts the uncalled herds by brand and ignores their size.
class Solution {
public:
    vector<int> corralCall(const vector<int>& brands, const vector<int>& called) {
        map<int, int> herdSize;
        for (const int brand : brands) ++herdSize[brand];
        vector<int> entry;
        for (const int brand : called) {
            const auto it = herdSize.find(brand);
            if (it == herdSize.end()) continue;
            entry.insert(entry.end(), it->second, brand);
            herdSize.erase(it);
        }
        for (const auto& [brand, size] : herdSize) entry.insert(entry.end(), size, brand);
        return entry;
    }
};
