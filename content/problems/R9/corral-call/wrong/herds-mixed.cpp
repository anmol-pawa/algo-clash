// Wrong: sorts the animals by herd size only, so herds of equal size are mixed together.
class Solution {
public:
    vector<int> corralCall(const vector<int>& brands, const vector<int>& called) {
        unordered_map<int, int> herdSize;
        for (const int brand : brands) ++herdSize[brand];
        unordered_map<int, int> place;
        for (size_t i = 0; i < called.size(); ++i) place[called[i]] = static_cast<int>(i);
        const int last = static_cast<int>(called.size());
        const auto placeOf = [&](int brand) {
            const auto it = place.find(brand);
            return it == place.end() ? last : it->second;
        };
        vector<int> entry(brands);
        stable_sort(entry.begin(), entry.end(), [&](int a, int b) {
            const int pa = placeOf(a);
            const int pb = placeOf(b);
            if (pa != pb) return pa < pb;
            return pa == last && herdSize[a] > herdSize[b];
        });
        return entry;
    }
};
