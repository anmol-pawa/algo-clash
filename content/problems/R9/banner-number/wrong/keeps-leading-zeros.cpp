// Right order, but a line of zeros prints as "000" instead of "0".
class Solution {
public:
    string bannerNumber(const vector<int>& plates) {
        vector<string> parts;
        parts.reserve(plates.size());
        for (const int p : plates) parts.push_back(to_string(p));
        sort(parts.begin(), parts.end(), [](const string& a, const string& b) { return a + b > b + a; });
        string banner;
        for (const string& part : parts) banner += part;
        return banner;
    }
};
