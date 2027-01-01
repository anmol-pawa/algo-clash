// Correct, but scans every animal again for each called brand: 2 * 10^10 steps at full size.
class Solution {
public:
    vector<int> corralCall(const vector<int>& brands, const vector<int>& called) {
        vector<int> entry;
        for (const int brand : called) {
            for (const int b : brands) {
                if (b == brand) entry.push_back(b);
            }
        }
        const unordered_set<int> listed(called.begin(), called.end());
        unordered_map<int, int> herdSize;
        for (const int b : brands) {
            if (!listed.count(b)) ++herdSize[b];
        }
        vector<pair<int, int>> rest;
        for (const auto& [brand, size] : herdSize) rest.push_back({-size, brand});
        sort(rest.begin(), rest.end());
        for (const auto& [negSize, brand] : rest) entry.insert(entry.end(), -negSize, brand);
        return entry;
    }
};
