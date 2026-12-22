// Right comparison, but a selection-style double loop: about 2 * 10^8 string comparisons for 20000 plates.
class Solution {
public:
    string bannerNumber(const vector<int>& plates) {
        vector<string> parts;
        parts.reserve(plates.size());
        for (const int p : plates) parts.push_back(to_string(p));
        for (size_t i = 0; i < parts.size(); ++i) {
            for (size_t j = i + 1; j < parts.size(); ++j) {
                if (parts[j] + parts[i] > parts[i] + parts[j]) swap(parts[i], parts[j]);
            }
        }
        string banner;
        for (const string& part : parts) banner += part;
        return banner[0] == '0' ? "0" : banner;
    }
};
