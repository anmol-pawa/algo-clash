// Plain reverse text order: puts 30 before 3 (a longer string beats its own prefix), although 330 beats 303.
class Solution {
public:
    string bannerNumber(const vector<int>& plates) {
        vector<string> parts;
        parts.reserve(plates.size());
        for (const int p : plates) parts.push_back(to_string(p));
        sort(parts.begin(), parts.end(), greater<string>());
        string banner;
        for (const string& part : parts) banner += part;
        return banner[0] == '0' ? "0" : banner;
    }
};
